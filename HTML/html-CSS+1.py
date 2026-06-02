import os
import re

def update_version(match):
    base_url = match.group(1)
    major = match.group(2)
    minor = match.group(3)
    quote = match.group(4)
    
    if major is not None and minor is not None:
        major_int = int(major)
        minor_int = int(minor)
        if minor_int >= 9:
            new_major = major_int + 1
            new_minor = 0
        else:
            new_major = major_int
            new_minor = minor_int + 1
        return f'{base_url}?v={new_major}.{new_minor}{quote}'
    else:
        return f'{base_url}?v=1.0{quote}'

# 🌟 改進點 1：精準鎖定路徑
# 取得腳本所在的絕對路徑，然後往上一層，確保只在 1150311JSSQL 目錄內執行
script_dir = os.path.dirname(os.path.abspath(__file__))
project_root = os.path.dirname(script_dir) 

print(f"🔍 [自動化進位系統] 鎖定專案路徑: {project_root}")
print("🚀 開始掃描 HTML 檔案...\n")

updated_count = 0

for root, dirs, files in os.walk(project_root):
    # 🌟 增加安全機制：避開 .git 或 node_modules (如果有的話)
    if '.git' in dirs: dirs.remove('.git')
    
    for file in files:
        if file.endswith('.html'):
            filepath = os.path.join(root, file)
            
            # 🌟 改進點 2：加入 errors='ignore' 預防編碼崩潰
            try:
                with open(filepath, 'r', encoding='utf-8', errors='ignore') as f:
                    content = f.read()

                pattern = r'(href="[^"]*?style\.css)(?:\?v=(\d+)\.(\d+))?(")'
                
                if re.search(pattern, content):
                    new_content = re.sub(pattern, update_version, content)
                    
                    if new_content != content:
                        with open(filepath, 'w', encoding='utf-8') as f:
                            f.write(new_content)
                        
                        # 顯示版本號與檔案名稱
                        ver_match = re.search(r'v=(\d+\.\d+)', new_content)
                        ver_str = ver_match.group(1) if ver_match else "1.0"
                        print(f"✅ 已處理 ({ver_str}): {os.path.relpath(filepath, project_root)}")
                        updated_count += 1
            except Exception as e:
                print(f"❌ 無法讀取檔案 (跳過): {filepath}，錯誤: {e}")

print(f"\n🎉 任務完成！共更新了 {updated_count} 個 HTML 檔案。")