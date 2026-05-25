import jwt

token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyX2lkIjoxLCJleHAiOjE3NzMwNTc0MDh9.fsHMap7otVDtUHqk_JKUiGXx6w46LnQVclflvgccd74'
secret_key = 'supersecretkey'

try:
    decoded = jwt.decode(token, secret_key, algorithms=['HS256'])
    print('Valid token:', decoded)
except Exception as e:
    print('Invalid token:', e)
