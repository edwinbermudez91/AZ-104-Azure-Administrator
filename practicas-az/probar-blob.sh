#!/bin/sh
# Ejecutar en cada VM de la práctica storage. Solo se muestra el resultado HTTP.
set -eu
: "${1:?Falta el nombre de la cuenta de almacenamiento}"
python3 - "$1" <<'PY'
import json
import email.utils
import re
import sys
import urllib.error
import urllib.request

account = sys.argv[1]
if not re.fullmatch(r'[a-z0-9]{3,24}', account):
    sys.exit('Nombre de cuenta no válido')
http = urllib.request.build_opener(urllib.request.ProxyHandler({}))
identity = urllib.request.Request(
    'http://169.254.169.254/metadata/identity/oauth2/token'
    '?api-version=2018-02-01&resource=https%3A%2F%2Fstorage.azure.com%2F',
    headers={'Metadata': 'true'})
with http.open(identity, timeout=10) as response:
    token = json.load(response)['access_token']
request = urllib.request.Request(
    f'https://{account}.blob.core.windows.net/?comp=list',
    headers={'Authorization': 'Bearer ' + token, 'x-ms-version': '2023-11-03',
             'x-ms-date': email.utils.formatdate(usegmt=True)})
try:
    with http.open(request, timeout=15) as response:
        print('HTTP', response.status)
except urllib.error.HTTPError as error:
    print('HTTP', error.code, error.headers.get('x-ms-error-code', ''))
PY
