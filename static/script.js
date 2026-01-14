function showEmotion(type) {
    let text = {
        buon: "😢 Bạn có thể cảm thấy mệt mỏi, mất động lực. Hãy thử nghỉ ngơi, nghe nhạc nhẹ.",
        lo_lang: "😰 Cảm giác bất an. Hít thở sâu, viết ra điều bạn lo.",
        tuc_gian: "😡 Hãy tạm dừng, uống nước, tránh phản ứng ngay.",
        so_hai: "😨 Nhắc nhở bản thân rằng bạn đang an toàn.",
        trong_rong: "😶 Cảm giác trống rỗng là dấu hiệu bạn cần kết nối."
    }
    document.getElementById("detail").innerText = text[type];
}

function send() {
    let msg = document.getElementById("msg").value;

    fetch("/chat", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({message: msg})
    })
    .then(res => res.json())
    .then(data => {
        document.getElementById("chat").innerHTML += 
            `<p><b>Bạn:</b> ${msg}</p><p><b>AI:</b> ${data.reply}</p>`;
    });
}
