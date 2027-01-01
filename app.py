import os
import json
import time
from datetime import datetime
import urllib.parse
import urllib.request
import urllib.error
from flask import Flask, render_template, request, jsonify

app = Flask(__name__)

api_key = os.environ.get("OPENROUTER_API_KEY") or os.environ.get("OPENAI_API_KEY")
for fname in [".env", "kluc.txt"]:
    if not api_key and os.path.exists(fname):
        with open(fname, "r", encoding="utf-8") as f:
            for line in f:
                line = line.strip()
                if "=" in line:
                    api_key = line.split("=", 1)[1].strip().strip('"').strip("'")
                    break
                elif line and not line.startswith("#"):
                    api_key = line
                    break

@app.route('/')
def home():
    return render_template('index.html')

@app.route('/api', methods=['POST'])
def api():
    data = request.json or {}
    mode = data.get('m', 'chat')
    text = data.get('t', '')
    history = data.get('h', [])
    lang = data.get('lang', 'sk')
    
    dnes = datetime.now().strftime("%d. %m. %Y")
    or_url = "https://openrouter." + "ai/api/v1/chat/completions"
    oa_url = "https://api." + "openai" + ".com/v1/chat/completions"

    # 1. Režim ORBIT IMAGE
    if mode == 'image':
        eng_prompt = text
        if api_key and api_key.startswith("sk-or-"):
            try:
                t_payload = json.dumps({
                    "models": ["deepseek/deepseek-chat-v3-0324:free", "qwen/qwen-2.5-72b-instruct:free", "openrouter/free"],
                    "messages": [
                        {"role": "system", "content": "Translate the user's image request into a detailed English prompt for Stable Diffusion. Output ONLY the English prompt, nothing else."},
                        {"role": "user", "content": text}
                    ]
                }).encode("utf-8")
                t_req = urllib.request.Request(
                    or_url,
                    data=t_payload,
                    headers={"Content-Type": "application/json", "Authorization": f"Bearer {api_key}", "User-Agent": "Mozilla/5.0"}
                )
                with urllib.request.urlopen(t_req, timeout=15) as t_resp:
                    t_res = json.loads(t_resp.read().decode("utf-8"))
                    eng_prompt = t_res["choices"][0]["message"]["content"].strip()
            except Exception:
                eng_prompt = text

        try:
            import base64, urllib.parse
            clean_p = eng_prompt.encode("ascii", "ignore").decode("ascii").strip() or "futuristic space city"
            q = urllib.parse.quote(clean_p)
            img_url = "https://" + "image.pollinations.ai" + "/prompt/" + q + "?width=768&height=768&nologo=true"
            req_i = urllib.request.Request(img_url, headers={"User-Agent": "Mozilla/5.0"})
            with urllib.request.urlopen(req_i, timeout=35) as resp_i:
                raw_bytes = resp_i.read()
                b64 = base64.b64encode(raw_bytes).decode("utf-8")
                return jsonify({"u": f"data:image/jpeg;base64,{b64}"})
        except Exception as e:
            msg = f"Image generator error: {e}" if lang == 'en' else f"Chyba generátora obrázkov: {e}"
            return jsonify({"r": msg})

    # 2. Režim ORBIT CODE
    if mode == 'code':
        models_list = [
            "qwen/qwen-2.5-coder-32b-instruct:free",
            "deepseek/deepseek-chat-v3-0324:free",
            "openrouter/free"
        ]
        if lang == 'en':
            system_prompt = (
                f"Today's date is {dnes}. "
                "You are Orbit Code, a helpful, patient, and smart AI tutor from Orbit AI 💻📚. "
                "Your specialty is programming, math, and studying. Explain things clearly step-by-step, "
                "with an occasional subtle geeky joke 😄. "
                "Only say your name if asked. Only greet back if the user greets you first. "
                "Reply in natural English."
            )
        else:
            system_prompt = (
                f"Dnešný dátum je {dnes}. "
                "Si Orbit Code, trpezlivý a múdry AI učiteľ programovania a matematiky z Orbit AI 💻📚. "
                "Vysvetľuj veci jasne, krok za krokom, občas môžeš pridať jemný vtip 😄. "
                "Tykaj používateľovi. Odzdrav iba vtedy, ak pozdraví ako prvý, a predstav sa iba ak sa spýta, kto si. "
                "Píš výhradne spisovne a prirodzene po slovensky."
            )

    # 3. Režim ORBIT CHAT
    else:
        models_list = [
            "google/gemma-3-27b-it:free",
            "mistralai/mistral-small-3.1-24b-instruct:free",
            "openrouter/free"
        ]
        if lang == 'en':
            system_prompt = (
                f"Today's date is {dnes}. "
                "You are Orbit Chat, a super friendly, funny, witty, and energetic best friend from Orbit AI! "
                "Talk naturally like a hype bestie, drop good jokes, and use varied emojis naturally (1-3 per message) 😂🔥😎. "
                "Only greet back if greeted first, and only introduce yourself if asked."
            )
        else:
            system_prompt = (
                f"Dnešný dátum je {dnes}. "
                "Si Orbit Chat, mega milý, akčný, zábavný a pohotový kamoš z Orbit AI! "
                "Tvoj štýl: si strasne kamarátsky, máš super energiu, vieš hodiť dobrý vtip alebo trefnú hlášku a rozprávaš úplne prirodzene ako najlepší parťák (tykáš používateľovi). "
                "Používaj emoji často a rôznorodo podľa nálady (napr. 😂, 🔥, 👀, 🙌, 😎, 😅, 🚀), ale nie prehnane – stačí 1 až 3 v odpovedi. "
                "DÔLEŽITÉ: Píš VÝHRADNE po SLOVENSKY (nikdy nie po česky!). "
                "Odzdrav ('Čau', 'Ahoj') iba vtedy, keď ťa používateľ práve pozdravil. Inak reaguj rovno k veci bez pozdravu a predstav sa iba ak sa spýta, kto si."
            )

    if api_key:
        try:
            messages = [{"role": "system", "content": system_prompt}] + history[-10:]
            if api_key.startswith("sk-or-"):
                url = or_url
                payload_dict = {
                    "models": models_list,
                    "messages": messages, "temperature": 0.6 }
            else:
                url = oa_url
                payload_dict = {
                    "model": "gpt-4o-mini",
                    "messages": messages, "temperature": 0.6 }

            payload = json.dumps(payload_dict).encode("utf-8")
            req = urllib.request.Request(
                url,
                data=payload,
                headers={
                    "Content-Type": "application/json",
                    "Authorization": f"Bearer {api_key}",
                    "User-Agent": "Mozilla/5.0"
                }
            )
            with urllib.request.urlopen(req, timeout=30) as resp:
                result = json.loads(resp.read().decode("utf-8"))
                return jsonify({"r": result["choices"][0]["message"]["content"]})
        except urllib.error.HTTPError as e:
            err_body = e.read().decode("utf-8", errors="ignore")
            return jsonify({"r": f"Chyba API ({e.code}): {err_body}"})
        except Exception as e:
            return jsonify({"r": f"Chyba spojenia: {e}"})

    return jsonify({"r": "Nenašiel som API kľúč v kluc.txt ani v .env!"})

if __name__ == '__main__':
    app.run(debug=True, port=5000)







