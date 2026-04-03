from flask import Flask, render_template, request, jsonify

app = Flask(__name__)

@app.route('/')
def home():
    return render_template('index.html')


@app.route('/calculate', methods=['POST'])
def calculate():

    data = request.json

    north = int(data['north'])
    south = int(data['south'])
    east = int(data['east'])
    west = int(data['west'])
    ambulance = data['ambulance']

    total = north + south + east + west

    if total == 0:
        total = 1

    north_t = round((north/total)*120)
    south_t = round((south/total)*120)
    east_t = round((east/total)*120)
    west_t = round((west/total)*120)

    if ambulance:
        north_t += 10

    return jsonify({
        "north": north_t,
        "south": south_t,
        "east": east_t,
        "west": west_t
    })


if __name__ == "__main__":
    app.run(debug=True)