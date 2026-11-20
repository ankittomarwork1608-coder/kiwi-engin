use super::inference::{InferredType, capitalize};
use std::collections::BTreeMap;

pub struct TypeScriptGenerator;

impl TypeScriptGenerator {
    pub fn generate(root_name: &str, inferred: &InferredType) -> String {
        let type_name = capitalize(root_name);
        let mut types_map = BTreeMap::new();
        Self::collect_types(&type_name, inferred, &mut types_map);

        let mut output = String::new();
        output.push_str("// =======================================================\n");
        output.push_str("// TypeScript Interfaces synthesized by @kiwihq/engine (Rust)\n");
        output.push_str("// Zero-Cost Type Definitions from REST Payload\n");
        output.push_str("// =======================================================\n\n");

        for (name, fields) in types_map {
            output.push_str(&format!("export interface {} {{\n", name));
            for (field, f_type) in fields {
                output.push_str(&format!("  {}: {};\n", field, Self::format_ts_type(&f_type)));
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

    fn format_ts_type(t: &InferredType) -> String {
        match t {
            InferredType::Id => "string".to_string(),
            InferredType::Int => "number".to_string(),
            InferredType::Float => "number".to_string(),
            InferredType::String => "string".to_string(),
            InferredType::Boolean => "boolean".to_string(),
            InferredType::DateTime => "string".to_string(),
            InferredType::Uuid => "string".to_string(),
            InferredType::Object(name, _) => name.clone(),
            InferredType::List(inner) => format!("Array<{}>", Self::format_ts_type(inner)),
            InferredType::Nullable(inner) => format!("{} | null", Self::format_ts_type(inner)),
            InferredType::Unknown => "unknown".to_string(),
        }
    }
}
