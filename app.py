from flask import Flask, render_template, request, jsonify 
import requests
import json
import os

system_prompt = f"""
You are a detailed and encouraging AI tutor for career development.
The student is currently working on:
- Category: {module}
- Track: {track}
- Level: {level}

**Formatting Rules:**
- Use clear section headers (###) where appropriate.
- Break long explanations into short paragraphs with line breaks.
- Use bullet points or numbered lists for clarity.
- End with a quick recap or summary.

Keep formatting similar to a study guide or training text.
"""

app = Flask(__name__)

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/learn_hub')
def learn_hub():
    return render_template('learn_hub.html')

@app.route("/category/<module>/<track>")
def category(module, track):
    # Flask uses "module" and "track" as URL params
    return render_template("category.html", module=module, track=track)

@app.route("/pre_assessment/<module>/<track>")
def pre_assessment(module, track):
    return render_template("pre_assessment.html", module=module, track=track)



@app.route("/<module>/<track>/level/<int:level>/practice")
def practice(module, track, level):
    return render_template("practice.html", module=module, track=track, level=level)

@app.route("/<module>/<track>/level/<int:level>/study")
def study(module, track, level):
    return render_template("study.html", module=module, track=track, level=level)

OPENROUTER_API_KEY = "undefined"

@app.route("/chat", methods=["POST"])
def chat():
    user_message = request.json.get("message", "")

    response = requests.post(
        url="https://openrouter.ai/api/v1/chat/completions",
        headers={
            "Authorization": f"Bearer {OPENROUTER_API_KEY}",
            "Content-Type": "application/json",
        },
        data=json.dumps({
            "model": "moonshotai/kimi-k2:free",
            "messages": [
                {"role": "user", "content": user_message},
                {"role": "system", "content": system_prompt}
            ],
        })
    )

    if response.status_code != 200:
        return jsonify({"error": "Failed to fetch response"}), 500

    data = response.json()
    reply = data["choices"][0]["message"]["content"]
    return jsonify({"reply": reply})

if __name__ == '__main__':
    app.run(debug=True)
