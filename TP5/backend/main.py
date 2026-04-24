from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
from db import get_db_connection
from psycopg2.extras import RealDictCursor

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], 
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ParticipanteCreate(BaseModel):
    nombre: str
    email: str
    edad: Optional[int] = None
    pais: Optional[str] = None
    modalidad: Optional[str] = None
    tecnologias: List[str] = []
    nivel: Optional[str] = None
    aceptaTerminos: Optional[bool] = False

@app.get("/participantes")
def obtener_participantes():
    conexion = get_db_connection()
    if not conexion:
        raise HTTPException(status_code=500, detail="Error de base de datos")

    cursor = conexion.cursor(cursor_factory=RealDictCursor)
    
    try:
        cursor.execute("SELECT * FROM participantes ORDER BY id DESC")
        participantes = cursor.fetchall()
        
        resultados = []
        for p in participantes:
            p_dict = dict(p)
            p_dict['aceptaTerminos'] = p_dict.pop('acepta_terminos', False)
            resultados.append(p_dict)
            
        return resultados
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
    finally:
        cursor.close()
        conexion.close()

@app.post("/participantes")
def crear_participante(participante: ParticipanteCreate):
    conexion = get_db_connection()
    if not conexion:
        raise HTTPException(status_code=500, detail="Error de base de datos")

    cursor = conexion.cursor()
    
    try:
        query = """
            INSERT INTO participantes 
            (nombre, email, edad, pais, modalidad, tecnologias, nivel, acepta_terminos)
            VALUES (%s, %s, %s, %s, %s, %s, %s, %s)
            RETURNING id
        """
        valores = (
            participante.nombre,
            participante.email,
            participante.edad,
            participante.pais,
            participante.modalidad,
            participante.tecnologias, 
            participante.nivel,
            participante.aceptaTerminos
        )
        cursor.execute(query, valores)
        nuevo_id = cursor.fetchone()[0]
        conexion.commit()
        return {"respuesta": "OK", "id": nuevo_id, "mje": "Participante creado exitosamente"}
    except Exception as e:
        conexion.rollback()
        raise HTTPException(status_code=500, detail=str(e))
    finally:
        cursor.close()
        conexion.close()

@app.delete("/participantes/{participante_id}")
def eliminar_participante(participante_id: int):
    conexion = get_db_connection()
    if not conexion:
        raise HTTPException(status_code=500, detail="Error de base de datos")

    cursor = conexion.cursor()
    
    try:
        query = "DELETE FROM participantes WHERE id = %s"
        cursor.execute(query, (participante_id,))
        conexion.commit()
        
        if cursor.rowcount > 0:
            return {"respuesta": "OK", "mje": "Participante eliminado exitosamente"}
        else:
            raise HTTPException(status_code=404, detail="Participante no encontrado")
    except Exception as e:
        conexion.rollback()
        raise HTTPException(status_code=500, detail=str(e))
    finally:
        cursor.close()
        conexion.close()

@app.put("/participantes/{participante_id}")
def actualizar_participante(participante_id: int, participante: ParticipanteCreate):
    conexion = get_db_connection()
    if not conexion:
        raise HTTPException(status_code=500, detail="Error de base de datos")

    cursor = conexion.cursor()
    
    try:
        query = """
            UPDATE participantes 
            SET nombre = %s, email = %s, edad = %s, pais = %s, modalidad = %s, 
                tecnologias = %s, nivel = %s, acepta_terminos = %s
            WHERE id = %s
        """
        valores = (
            participante.nombre,
            participante.email,
            participante.edad,
            participante.pais,
            participante.modalidad,
            participante.tecnologias, 
            participante.nivel,
            participante.aceptaTerminos,
            participante_id
        )
        cursor.execute(query, valores)
        conexion.commit()
        
        if cursor.rowcount > 0:
            return {"respuesta": "OK", "mje": "Participante actualizado exitosamente"}
        else:
            raise HTTPException(status_code=404, detail="Participante no encontrado")
    except Exception as e:
        conexion.rollback()
        raise HTTPException(status_code=500, detail=str(e))
    finally:
        cursor.close()
        conexion.close()