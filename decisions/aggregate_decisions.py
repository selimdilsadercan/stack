import os
import json

def aggregate_decisions():
    base_path = r"c:\Users\Lenovo\Desktop\stack\decisions"
    output_file = os.path.join(base_path, "catalog_summary.json")
    
    # Structure: pillars -> { pillar_name -> categories -> { category_name -> decisions -> [] } }
    pillar_data = {}
    total_decisions = 0
    total_categories = set()

    for root, dirs, files in os.walk(base_path):
        # Skip the root directory files and the summary file itself
        if root == base_path:
            continue
            
        # Determine the pillar (first subfolder after 'data/')
        relative_path = os.path.relpath(root, base_path)
        path_parts = relative_path.split(os.sep)
        
        if not path_parts:
            continue
            
        current_pillar = path_parts[0]
        # Skip if it's a hidden folder or script related
        if current_pillar.startswith('.') or current_pillar == 'scripts':
            continue

        for file in files:
            if file.endswith(".json") and file != "catalog_summary.json":
                file_path = os.path.join(root, file)
                try:
                    with open(file_path, 'r', encoding='utf-8') as f:
                        decision = json.load(f)
                        
                        # Enrich decision with its pillar and metadata
                        decision['pillar'] = current_pillar
                        category_id = decision.get('category', 'uncategorized')
                        
                        # Initialize Pillar if not exists
                        if current_pillar not in pillar_data:
                            pillar_data[current_pillar] = {
                                "id": current_pillar,
                                "categories": {}
                            }
                        
                        # Initialize Category inside Pillar if not exists
                        if category_id not in pillar_data[current_pillar]["categories"]:
                            pillar_data[current_pillar]["categories"][category_id] = {
                                "id": category_id,
                                "decisions": []
                            }
                            total_categories.add(f"{current_pillar}/{category_id}")
                        
                        # Clean up options and build final object
                        cleaned_decision = {
                            "id": decision.get("id"),
                            "label": decision.get("label"),
                            "level": decision.get("level", "standard"),
                            "pillar": current_pillar,
                            "category": category_id,
                            "options": [
                                {"id": opt["id"], "label": opt["label"]} 
                                for opt in decision.get("options", [])
                            ]
                        }
                        
                        # Add decision to identified pillar/category
                        pillar_data[current_pillar]["categories"][category_id]["decisions"].append(cleaned_decision)
                        total_decisions += 1
                except Exception as e:
                    print(f"Error reading {file_path}: {e}")

    final_output = {
        "metadata": {
            "total_pillars": len(pillar_data),
            "total_categories": len(total_categories),
            "total_decisions": total_decisions
        },
        "pillars": pillar_data
    }

    with open(output_file, 'w', encoding='utf-8') as f:
        json.dump(final_output, f, indent=2, ensure_ascii=False)
    
    print(f"Successfully aggregated {total_decisions} decisions into {output_file} grouped by Pillars.")

if __name__ == "__main__":
    aggregate_decisions()
