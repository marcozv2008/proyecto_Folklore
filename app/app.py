# Importa las nuevas librerías al inicio
from flask import Flask, request, redirect, url_for, jsonify # <-- Añade jsonify
import json
import os
from datetime import datetime
from flask_cors import CORS # <-- Añade CORS

def hay_solapamiento(nueva_inicio, nueva_fin, bandas, idx_ignorar=None):
    # ... (tu función no cambia)
    fmt = "%H:%M"
    nueva_inicio = datetime.strptime(nueva_inicio, fmt)
    nueva_fin = datetime.strptime(nueva_fin, fmt)
    for idx, banda in enumerate(bandas):
        if idx == idx_ignorar:
            continue
        inicio = datetime.strptime(banda['hora'], fmt)
        fin = datetime.strptime(banda['hora_fin'], fmt)
        if not (nueva_fin <= inicio or nueva_inicio >= fin):
            return True
    return False

def cargar_eventos():
    # ... (tu función no cambia)
    path = os.path.join(os.path.dirname(__file__), 'eventos.json')
    if not os.path.exists(path):
        with open(path, 'w') as f:
            json.dump({}, f)
    with open(path, encoding='utf-8') as f:
        return json.load(f)

def guardar_eventos(eventos):
    # ... (tu función no cambia)
    path = os.path.join(os.path.dirname(__file__), 'eventos.json')
    with open(path, 'w', encoding='utf-8') as f:
        json.dump(eventos, f, ensure_ascii=False, indent=2)

def create_app():
    app = Flask(__name__)
    CORS(app) # <-- INICIA CORS AQUÍ

    # --- RUTA DE LOGIN (AHORA API) ---
    @app.route('/api/login', methods=['POST']) # Cambiamos la ruta a /api/login
    def Login():
        # React envía JSON, no formularios. Usamos request.get_json()
        data = request.get_json() 
        username = data.get('username')
        password = data.get('password')
        
        if username == "Marco" and password == "12345":
            # Devuelve JSON con éxito y el "rol"
            return jsonify({"success": True, "role": "admin_general"})
        elif username == 'Roberth' and password == '54321':
            return jsonify({"success": True, "role": "admin_pos"})
        else:
            # Devuelve un JSON de error con código 401 (No autorizado)
            return jsonify({"success": False, "message": "Credenciales incorrectas"}), 401

    # --- RUTA DE CRONOGRAMA (AHORA API) ---
    @app.route('/api/cronograma') # Cambiamos la ruta
    def Cronograma():
        eventos = cargar_eventos()
        # Simplemente devolvemos todos los eventos. React se encargará de filtrarlos.
        return jsonify(eventos)

    # --- RUTA DE CONFIG_CRONO (AHORA API) ---
    # Esta es la más compleja. La mantenemos como una sola ruta
    # para simplificar, pero devolverá JSON.
    @app.route('/api/config_crono', methods=['GET', 'POST'])
    def ConfigCrono():
        eventos = cargar_eventos()
        mensaje = ""
        fecha_noche = request.args.get("fecha_noche")
        eventos_noche = []
        banda_a_editar = None
        idx_banda_editar = None

        if request.method == "POST":
            # IMPORTANTE: Debes cambiar TODAS las referencias de 
            # request.form[...] a request.get_json().get(...)
            # ya que React envía JSON.
            data = request.get_json()

            # Ejemplo de cambio:
            # if 'fecha' in request.form and 'hora_inicio' in request.form:
            if 'fecha' in data and 'hora_inicio' in data:
                # fecha = request.form['fecha']
                fecha = data['fecha']
                # ... (y así con todo el resto de tu lógica POST) ...
                # ...
                # ... (Toda tu lógica de POST va aquí, modificada para usar 'data')
                # ...

                # Al final de una operación POST exitosa, devuelve un JSON de éxito
                # (Ejemplo para "Agregar nueva noche")
                # if fecha not in eventos:
                #    ...
                #    guardar_eventos(eventos)
                #    return jsonify({"success": True, "message": f"Noche {fecha} agregada."})
                
                # --- (Debes adaptar toda tu lógica POST) ---
                pass # Borra este 'pass' cuando adaptes tu lógica
                
        # --- Lógica GET (cuando React carga la página) ---
        if request.method == "GET" and "editar_banda" in request.args and "fecha_noche" in request.args:
            # ... (tu lógica GET para editar banda no cambia)
            fecha_noche = request.args["fecha_noche"]
            idx_banda_editar = int(request.args["editar_banda"])
            if fecha_noche in eventos and 0 <= idx_banda_editar < len(eventos[fecha_noche]):
                banda_a_editar = eventos[fecha_noche][idx_banda_editar]

        noches = sorted(eventos.keys())
        if fecha_noche and fecha_noche in eventos:
            eventos_noche = sorted(
                [
                    dict(banda, idx=i)
                    for i, banda in enumerate(eventos[fecha_noche])
                ],
                key=lambda x: x['hora']
            )

        # EN LUGAR DE RENDER_TEMPLATE, DEVOLVEMOS JSON
        return jsonify(
            noches=noches,
            eventos_noche=eventos_noche, # Renombrado de 'eventos'
            fecha_seleccionada=fecha_noche,
            banda_a_editar=banda_a_editar,
            idx_banda_editar=idx_banda_editar
        )

    # Ya no necesitamos la ruta '/' (index), React la manejará.
    # @app.route('/')
    # def index():
    #     return render_template('index.html')

    return app

# NOTA: Tus carpetas 'templates' y 'app/static' ya no son usadas por Flask.