from flask import Flask, request, jsonify

app = Flask(__name__)

# Endpoint POST /prediksi
@app.route('/prediksi', methods=['POST'])
def prediksi():
    data = request.json
    ph = data.get('ph')
    lembap = data.get('lembap_udara')

    # Logika klasifikasi sederhana berdasarkan nilai ph dan lembap_udara
    hasil_prediksi = "Ideal" 
    
    if ph < 5.5:
        hasil_prediksi = "Terlalu Asam" 
    elif ph > 7.5:
        hasil_prediksi = "Terlalu Basa" 
    elif lembap < 60:
        hasil_prediksi = "Kering" 
    elif lembap > 90:
        hasil_prediksi = "Terlalu Lembap" 

    # Mengembalikan output JSON dengan nilai_confidence
    return jsonify({
        "prediksi": hasil_prediksi,
        "nilai_confidence": 0.85
    })

if __name__ == '__main__':
    # Berjalan di port internal 5001
    app.run(host='0.0.0.0', port=5001)