import json
import uuid
from typing import Any, Dict


def generate_id() -> str:
    """Generate unique ID"""
    return str(uuid.uuid4())


def to_dict(obj: Any) -> Dict:
    """Convert object to dictionary"""
    if isinstance(obj, dict):
        return obj
    return obj.__dict__


def parse_json(data: str) -> Dict:
    """Parse JSON string"""
    try:
        return json.loads(data)
    except:
        return {}


def dump_json(data: Dict) -> str:
    """Convert dict to JSON string"""
    return json.dumps(data)
