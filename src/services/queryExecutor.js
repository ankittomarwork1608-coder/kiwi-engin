// ============================================================
// APIForge Portal — GraphQL Mock Query Executor (PRD FR-03, BR-03, Section 12)
// Validates query fields against active SDL schema and returns filtered mock JSON.
// ============================================================

import storageService from './storageService';

/**
 * Tokenize a simple GraphQL query string
 */
function tokenize(queryStr) {
  const tokens = [];
  let i = 0;
  const len = queryStr.length;

  while (i < len) {
    const ch = queryStr[i];

    // Skip whitespace & commas
    if (/\s|,/.test(ch)) {
      i++;
      continue;
    }

    // Skip comments
    if (ch === '#') {
      while (i < len && queryStr[i] !== '\n') i++;
      continue;
    }

    // Structural characters
    if (ch === '{' || ch === '}' || ch === '(' || ch === ')' || ch === ':') {
      tokens.push({ type: 'PUNCTUATION', value: ch, pos: i });
      i++;
      continue;
    }

    // Names & identifiers
    if (/[a-zA-Z_]/.test(ch)) {
      let word = '';
      while (i < len && /[a-zA-Z0-9_]/.test(queryStr[i])) {
        word += queryStr[i];
        i++;
      }
      tokens.push({ type: 'NAME', value: word, pos: i - word.length });
      continue;
    }

    // Numbers & strings (arguments)
    if (ch === '"') {
      let str = '';
      i++;
      while (i < len && queryStr[i] !== '"') {
        str += queryStr[i];
        i++;
      }
      i++;
      tokens.push({ type: 'STRING', value: str, pos: i });
      continue;
    }

    if (/[0-9]/.test(ch)) {
      let num = '';
      while (i < len && /[0-9.]/.test(queryStr[i])) {
        num += queryStr[i];
        i++;
      }
      tokens.push({ type: 'NUMBER', value: num, pos: i });
      continue;
    }

    i++;
  }

  return tokens;
}

/**
 * Parse a selection set: { field1 field2 { nestedField } }
 */
function parseSelectionSet(tokens, state) {
  const selections = [];

  if (state.pos >= tokens.length || tokens[state.pos].value !== '{') {
    throw new Error('Expected "{" to begin selection set.');
  }
  state.pos++; // consume '{'

  while (state.pos < tokens.length && tokens[state.pos].value !== '}') {
    const token = tokens[state.pos];

    if (token.type !== 'NAME') {
      throw new Error(`Expected field name, got "${token.value}" at position ${token.pos}.`);
    }

    const fieldName = token.value;
    state.pos++;

    // Optional arguments: (id: 101)
    if (state.pos < tokens.length && tokens[state.pos].value === '(') {
      state.pos++;
      while (state.pos < tokens.length && tokens[state.pos].value !== ')') {
        state.pos++;
      }
      if (state.pos < tokens.length && tokens[state.pos].value === ')') {
        state.pos++;
      }
    }

    let subSelections = null;
    if (state.pos < tokens.length && tokens[state.pos].value === '{') {
      subSelections = parseSelectionSet(tokens, state);
    }

    selections.push({
      name: fieldName,
      subSelections,
    });
  }

  if (state.pos >= tokens.length || tokens[state.pos].value !== '}') {
    throw new Error('Expected "}" to close selection set.');
  }
  state.pos++; // consume '}'

  return selections;
}

/**
 * Parse full query AST
 */
export function parseQuery(queryStr) {
  if (!queryStr || !queryStr.trim()) {
    throw new Error('Query string is empty.');
  }

  const tokens = tokenize(queryStr);
  if (tokens.length === 0) {
    throw new Error('No valid GraphQL tokens found.');
  }

  const state = { pos: 0 };

  // Optional "query" or "query Name"
  if (tokens[state.pos]?.value === 'query') {
    state.pos++;
    if (tokens[state.pos]?.type === 'NAME') {
      state.pos++; // operation name
    }
    // Optional variable definitions: ($id: ID!)
    if (tokens[state.pos]?.value === '(') {
      while (state.pos < tokens.length && tokens[state.pos].value !== ')') {
        state.pos++;
      }
      if (tokens[state.pos]?.value === ')') state.pos++;
    }
  }

  const rootSelections = parseSelectionSet(tokens, state);
  return rootSelections;
}

/**
 * Filter a data object or array based on GraphQL selections
 */
function filterDataBySelections(data, selections, currentTypeName, schemaTypes, errors) {
  if (data === null || data === undefined) return null;

  // If array, apply filtering to each element
  if (Array.isArray(data)) {
    return data.map((item) =>
      filterDataBySelections(item, selections, currentTypeName, schemaTypes, errors)
    );
  }

  if (typeof data !== 'object') {
    return data;
  }

  const result = {};
  const availableFields = schemaTypes[currentTypeName] || {};

  for (const sel of selections) {
    const fieldKey = sel.name;

    // PRD Validation Rule (BR-03 & Section 12):
    // "Cannot query field 'X' on type 'Y'."
    const fieldDef = availableFields[fieldKey];
    if (!fieldDef && Object.keys(availableFields).length > 0) {
      errors.push(`Cannot query field '${fieldKey}' on type '${currentTypeName}'.`);
      continue;
    }

    const rawValue = data[fieldKey];

    if (sel.subSelections && sel.subSelections.length > 0) {
      // Determine nested type name from field definition or heuristic
      let nestedTypeName = currentTypeName + fieldKey.charAt(0).toUpperCase() + fieldKey.slice(1);
      if (fieldDef) {
        nestedTypeName = fieldDef.replace(/[[\]!]/g, '');
      }

      result[fieldKey] = filterDataBySelections(
        rawValue,
        sel.subSelections,
        nestedTypeName,
        schemaTypes,
        errors
      );
    } else {
      result[fieldKey] = rawValue !== undefined ? rawValue : null;
    }
  }

  return result;
}

/**
 * Execute a mock query against generated schema & sample JSON (PRD FR-03, BR-03, Section 9)
 * Supports both signatures:
 *   executeMockQuery(queryStr, endpointId)  <-- PRD Section 9 contract
 *   executeMockQuery(queryStr, schemaMetadata, sampleJson)
 */
export function executeMockQuery(queryStr, schemaMetadata, sampleJson) {
  const startTime = performance.now();
  const errors = [];

  let effectiveSchema = schemaMetadata;
  let effectiveSample = sampleJson;

  // PRD Section 9 Support: lookup by endpointId if sampleJson omitted
  if (typeof schemaMetadata === 'string' && (sampleJson === undefined || sampleJson === null)) {
    const endpoint = storageService.getEndpointById(schemaMetadata);
    if (endpoint) {
      effectiveSchema = endpoint.generatedSdl;
      effectiveSample = endpoint.sampleJson;
    }
  }

  // Parse sample data
  let parsedSample;
  try {
    parsedSample = typeof effectiveSample === 'string' ? JSON.parse(effectiveSample) : effectiveSample;
  } catch (err) {
    return {
      errors: [{ message: `Invalid mock data source: ${err.message}` }],
      executionTimeMs: 0.1,
    };
  }

  // Parse query AST
  let rootSelections;
  try {
    rootSelections = parseQuery(queryStr);
  } catch (err) {
    return {
      errors: [{ message: `Syntax Error: ${err.message}` }],
      executionTimeMs: 0.2,
    };
  }

  // Normalize schemaTypes map
  const schemaTypes = {};
  if (typeof effectiveSchema === 'string') {
    // Parse types from SDL: type Name { field: Type ... }
    const typeRegex = /type\s+([A-Za-z0-9_]+)[^{]*\{([^}]+)\}/g;
    let match;
    while ((match = typeRegex.exec(effectiveSchema)) !== null) {
      const typeName = match[1];
      const body = match[2];
      schemaTypes[typeName] = {};
      const fieldLines = body.split('\n');
      for (const line of fieldLines) {
        const clean = line.replace(/#[^\n]*/g, '').trim();
        const fieldMatch = clean.match(/^([A-Za-z0-9_]+)\s*:\s*([A-Za-z0-9_!\[\]]+)/);
        if (fieldMatch) {
          schemaTypes[typeName][fieldMatch[1]] = fieldMatch[2];
        }
      }
    }
  } else if (effectiveSchema && effectiveSchema.collectedTypes) {
    for (const [tName, fields] of Object.entries(effectiveSchema.collectedTypes)) {
      schemaTypes[tName] = {};
      if (Array.isArray(fields)) {
        for (const f of fields) {
          schemaTypes[tName][f.name] = f.type;
        }
      } else if (typeof fields === 'object') {
        schemaTypes[tName] = fields;
      }
    }
  }

  let rootTypeName = (typeof effectiveSchema === 'object' && effectiveSchema?.rootTypeName) || 'AutoGenerated';
  if (rootTypeName === 'AutoGenerated' && Object.keys(schemaTypes).length > 0) {
    // Find the first non-Query type
    const nonQuery = Object.keys(schemaTypes).find((t) => t !== 'Query' && t !== 'Mutation');
    if (nonQuery) rootTypeName = nonQuery;
  }
  const queryMethodName = (typeof effectiveSchema === 'object' && effectiveSchema?.queryMethodName) || (rootTypeName.charAt(0).toLowerCase() + rootTypeName.slice(1));

  const dataResult = {};

  // Check if rootSelections contains a single wrapper matching queryMethodName or rootTypeName
  const isWrappedQuery = rootSelections.length === 1 && 
    (rootSelections[0].name.toLowerCase() === queryMethodName.toLowerCase() ||
     rootSelections[0].name.toLowerCase() === rootTypeName.toLowerCase() ||
     rootSelections[0].name === 'data' ||
     (schemaTypes['Query'] && schemaTypes['Query'][rootSelections[0].name]));

  if (isWrappedQuery) {
    const wrapper = rootSelections[0];
    const filtered = filterDataBySelections(
      parsedSample,
      wrapper.subSelections || [],
      rootTypeName,
      schemaTypes,
      errors
    );
    dataResult[wrapper.name] = filtered;
  } else {
    // Direct fields selection on root entity
    const filtered = filterDataBySelections(
      parsedSample,
      rootSelections,
      rootTypeName,
      schemaTypes,
      errors
    );
    if (filtered && typeof filtered === 'object') {
      Object.assign(dataResult, filtered);
    }
  }

  const executionTimeMs = Math.round((performance.now() - startTime) * 100) / 100;

  if (errors.length > 0) {
    return {
      errors: errors.map((msg) => ({ message: msg })),
      data: null,
      executionTimeMs,
      latencyMs: executionTimeMs,
    };
  }

  return {
    data: dataResult,
    executionTimeMs,
    latencyMs: executionTimeMs,
  };
}

export const parseQueryFields = parseQuery;
