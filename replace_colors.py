import os

def replace_colors(directory):
    replacements = {
        'bg-indigo-': 'bg-sky-',
        'text-indigo-': 'text-sky-',
        'border-indigo-': 'border-sky-',
        'bg-blue-': 'bg-sky-',
        'text-blue-': 'text-sky-',
        'border-blue-': 'border-sky-',
        'ring-indigo-': 'ring-sky-',
        'ring-blue-': 'ring-sky-'
    }
    
    for root, dirs, files in os.walk(directory):
        for file in files:
            if file.endswith('.jsx'):
                filepath = os.path.join(root, file)
                with open(filepath, 'r', encoding='utf-8') as f:
                    content = f.read()
                
                new_content = content
                for old, new in replacements.items():
                    new_content = new_content.replace(old, new)
                
                if new_content != content:
                    with open(filepath, 'w', encoding='utf-8') as f:
                        f.write(new_content)
                    print(f"Updated: {filepath}")

if __name__ == "__main__":
    replace_colors('src')
