# app.py
from flask import Flask, request, jsonify, abort
from flask_cors import CORS, cross_origin
import sendgrid
import os
from sendgrid.helpers.mail import *
app = Flask(__name__)
cors = CORS(app)
app.config['CORS_HEADERS'] = 'Content-Type'

@app.route('/email', methods=['POST'])
@cross_origin()
def post_something():
    param = request.json

    sendgrid_secret = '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'
    from_email = Email("mandychenpersonalsite@gmail.com")
    to_email = To("mandyhchenn@gmail.com")
    mail = Mail(from_email, to_email)
    mail.dynamic_template_data = {
        'Name': param['Name'],
        'Email': param['Email'],
        'Message': param['Message']
    }
    mail.template_id = 'd-821ca1d27600467c9d4d86b7686d3341'

    try:
        sg = sendgrid.SendGridAPIClient(sendgrid_secret)
        response = sg.send(mail)
        code, body, headers = response.status_code, response.body, response.headers
        print(f"Response code: {code}")
        print(f"Response headers: {headers}")
        print(f"Response body: {body}")
        print("Dynamic Messages Sent!")
    except Exception as e:
        abort(500, description=e)

    return jsonify(param)

# A welcome message to test our server
@app.route('/')
def index():
    return "<h1>Get Works.</h1>"

if __name__ == '__main__':
    # Threaded option to enable multiple instances for multiple user access support
    app.run(threaded=True, port=5000)