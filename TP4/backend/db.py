import psycopg2
from psycopg2 import Error

def get_db_connection():
    try:
        connection = psycopg2.connect(
            host='localhost',
            port=5432,
            database='tp4magni_db',
            user='postgres',  
            password='tutuca05',
            application_name='tp4_app'
        )
        return connection
    except Error as e:
        print(f"Error al conectar a PostgreSQL: {e}")
        return None