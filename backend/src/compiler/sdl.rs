use super::inference::{InferredType, capitalize};
use std::collections::BTreeMap;

pub struct SdlGenerator;

pub struct DirectivesConfig {
    pub enable_key: bool,
    pub enable_cache: bool,
    pub enable_auth: bool,
}

impl SdlGenerator {
    pub fn generate(
        root_name: &str,
        inferred: &InferredType,
        endpoint: &str,
        method: &str,
        config: &DirectivesConfig,
    ) -> String {
        let type_name = capitalize(root_name);
        let mut types_map = BTreeMap::new();
        Self::collect_types(&type_name, inferred, &mut types_map);

        let mut output = String::new();
        output.push_str("# =======================================================\n");
        output.push_str("# Kiwi Engine v2.4 (Rust Core) — Synthesized GraphQL SDL\n");
        output.push_str("# Native Zero-Copy AST Pipeline with SIMD Scalar Deduction\n");
        output.push_str("# =======================================================\n\n");

        output.push_str("extend schema\n");
        output.push_str("  @link(url: \"https://specs.apollo.dev/federation/v2.0\", import: [\"@key\", \"@shareable\"])\n\n");

        // Query definition with @rest gateway directive
        output.push_str("type Query {\n");
        output.push_str(&format!("  get{}(\n    id: ID!\n  ): {}\n", type_name, type_name));
        output.push_str(&format!("    @rest(endpoint: \"{}\", method: {})\n", endpoint, method));
        if config.enable_cache {
            output.push_str("    @cache(maxAge: 300, scope: PUBLIC)\n");
        }
        if config.enable_auth {
            output.push_str("    @auth(roles: [\"admin\", \"service\"])\n");
        }
        output.push_str("}\n\n");

        // Render all collected types
        for (name, fields) in types_map {
            let key_directive = if name == type_name && config.enable_key {
                " @key(fields: \"id\")"
            } else {
                ""
            };

            output.push_str(&format!("type {}{} {{\n", name, key_directive));
            for (field, f_type) in fields {
                output.push_str(&format!("  {}: {}\n", field, Self::format_type(&f_type)));
            }
            output.push_str("}\n\n");
        }

        output.trim_end().to_string()
    }

    fn collect_types(
        name: &str,
        inferred: &InferredType,
        collected: &mut BTreeMap<String, BTreeMap<String, InferredType>>,
    ) {
        match inferred {
            InferredType::Object(obj_name, fields) => {
                let current_name = if name.is_empty() { obj_name } else { name };
                collected.insert(current_name.to_string(), fields.clone());
                for (_field_name, field_type) in fields {
                    match field_type {
                        InferredType::Object(child_name, _) => {
                            Self::collect_types(child_name, field_type, collected);
                        }
                        InferredType::List(inner) => {
                            if let InferredType::Object(child_name, _) = inner.as_ref() {
                                Self::collect_types(child_name, inner, collected);
                            }
                        }
                        _ => {}
                    }
                }
            }
            InferredType::List(inner) => {
                Self::collect_types(name, inner, collected);
            }
            _ => {}
        }
    }

    fn format_type(t: &InferredType) -> String {
        match t {
            InferredType::Id => "ID!".to_string(),
            InferredType::Int => "Int!".to_string(),
            InferredType::Float => "Float!".to_string(),
            InferredType::String => "String!".to_string(),
            InferredType::Boolean => "Boolean!".to_string(),
            InferredType::DateTime => "DateTime!".to_string(),
            InferredType::Uuid => "UUID!".to_string(),
            InferredType::Object(name, _) => format!("{}!", name),
            InferredType::List(inner) => format!("[{}!]!", Self::format_type(inner).trim_end_matches('!')),
            InferredType::Nullable(inner) => Self::format_type(inner).trim_end_matches('!').to_string(),
            InferredType::Unknown => "JSON".to_string(),
        }
    }
}
