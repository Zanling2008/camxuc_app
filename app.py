from flask import Flask, render_template, request, jsonify
import openai

app = Flask(__name__)

# 👉 THAY API KEY CỦA BẠN
openai.api_key = "YOUR_API_KEY"

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/chat", methods=["POST"])
def chat():
    user_msg = request.json["message"]

    response = openai.ChatCompletion.create(
        model="gpt-3.5-turbo",
        messages=[
            {"role": "system", "content": "Bạn là trợ lý hỗ trợ cảm xúc, nói chuyện nhẹ nhàng, an ủi."},
            {"role": "user", "content": user_msg}
        ]
    )

    reply = response.choices[0].message.content
    return jsonify({"reply": reply})

if __name__ == "__main__":
    app.run(debug=True)
