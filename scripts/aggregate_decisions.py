import os
import json

def aggregate_decisions(data_path):
    catalog = {
        "metadata": {
            "total_categories": 0,
            "total_decisions": 0
        },
        "categories": {}
    }

    for root, dirs, files in os.walk(data_path):
        for file in files:
            if file.endswith('.json') and file != 'catalog_summary.json':
                file_path = os.path.join(root, file)
                # Get the pillar (first folder after data_path)
                rel_path = os.path.relpath(root, data_path)
                pillar = rel_path.split(os.sep)[0] if rel_path != "." else "root"
                
                try:
                    with open(file_path, 'r', encoding='utf-8') as f:
                        decision = json.load(f)
                        
                        category_id = decision.get('category', 'unknown')
                        if category_id not in catalog['categories']:
                            catalog['categories'][category_id] = {
                                "id": category_id,
                                "decisions": []
                            }
                        
                        # Add to catalog
                        catalog['categories'][category_id]['decisions'].append({
                            "id": decision.get('id'),
                            "label": decision.get('label'),
                            "level": decision.get('level', 'standard'),
                            "pillar": pillar,
                            "options": [
                                {"id": opt['id'], "label": opt['label']} 
                                for opt in decision.get('options', [])
                            ]
                        })
                        catalog['metadata']['total_decisions'] += 1
                except Exception as e:
                    print(f"Error reading {file_path}: {e}")

    catalog['metadata']['total_categories'] = len(catalog['categories'])
    return catalog

if __name__ == "__main__":
    DATA_DIR = r"c:\Users\Lenovo\Desktop\stack\data"
    OUTPUT_FILE = r"c:\Users\Lenovo\Desktop\stack\data\catalog_summary.json"
    
    summary = aggregate_decisions(DATA_DIR)
    
    with open(OUTPUT_FILE, 'w', encoding='utf-8') as f:
        json.dump(summary, f, indent=2)
    
    print(f"Successfully aggregated {summary['metadata']['total_decisions']} decisions into {OUTPUT_FILE}")
