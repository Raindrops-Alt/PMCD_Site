from flask import Flask, render_template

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


@app.route("/<module>/<track>/level/<int:level>/study")
def study(module, track, level):
    return render_template("study.html", module=module, track=track, level=level)

@app.route("/<module>/<track>/level/<int:level>/practice")
def practice(module, track, level):
    return render_template("practice.html", module=module, track=track, level=level)

if __name__ == '__main__':
    app.run(debug=True)
