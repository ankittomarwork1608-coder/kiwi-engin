use serde::{Deserialize, Serialize};
use serde_json::Value;
use std::collections::BTreeMap;

#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
pub enum InferredType {
    Id,
    Int,
    Float,
    String,
    Boolean,
    DateTime,
    Uuid,
    Object(String, BTreeMap<String, InferredType>),
    List(Box<InferredType>),
    Nullable(Box<InferredType>),
    Unknown,
}

pub struct SchemaInferrer;

impl SchemaInferrer {
    /// Recursively infer a typed structure from arbitrary JSON values
    pub fn infer(root_name: &str, value: &Value) -> InferredType {
        match value {
            Value::Null => InferredType::Unknown,
            Value::Bool(_) => InferredType::Boolean,
            Value::Number(n) => {
                if n.is_i64() || n.is_u64() {
                    InferredType::Int
                } else {
                    InferredType::Float
                }
            }
            Value::String(s) => {
                if is_uuid(s) {
                    InferredType::Uuid
                } else if is_datetime(s) {
                    InferredType::DateTime
                } else {
                    InferredType::String
                }
            }
            Value::Array(arr) => {
                if arr.is_empty() {
                    InferredType::List(Box::new(InferredType::Unknown))
                } else {
                    // Infer element type from the first element or merge
                    let elem_name = format!("{}Item", capitalize(root_name));
                    let elem_type = Self::infer(&elem_name, &arr[0]);
                    InferredType::List(Box::new(elem_type))
                }
            }
            Value::Object(map) => {
                let mut fields = BTreeMap::new();
                for (k, v) in map {
                    let field_name = to_snake_or_camel(k);
                    let child_type_name = format!("{}{}", capitalize(root_name), capitalize(k));
                    
                    if k.eq_ignore_ascii_case("id") {
                        fields.insert(field_name, InferredType::Id);
                    } else {
                        fields.insert(field_name, Self::infer(&child_type_name, v));
                    }
                }
                InferredType::Object(capitalize(root_name), fields)
            }
        }
    }
}

fn is_datetime(s: &str) -> bool {
    chrono::DateTime::parse_from_rfc3339(s).is_ok()
        || chrono::NaiveDateTime::parse_from_str(s, "%Y-%m-%d %H:%M:%S").is_ok()
        || chrono::NaiveDate::parse_from_str(s, "%Y-%m-%d").is_ok()
}

fn is_uuid(s: &str) -> bool {
    s.len() == 36 && s.chars().filter(|&c| c == '-').count() == 4
}

pub fn capitalize(s: &str) -> String {
    let mut c = s.chars();
    match c.next() {
        None => String::new(),
        Some(f) => f.to_uppercase().collect::<String>() + c.as_str(),
    }
}

fn to_snake_or_camel(s: &str) -> String {
    s.replace('-', "_")
}
