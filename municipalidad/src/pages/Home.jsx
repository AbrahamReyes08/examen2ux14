import styles from './Home.module.css'
import { Button, Table } from 'antd'
import axios from 'axios'
import { message } from 'antd'
import { useState } from 'react'

const Home = () => {
    const [impuestos, setImpuestos] = useState([])

    const handleGetImpuestos = async () => {
        try {
            const API_URL = import.meta.env.VITE_API_URL;
            const response = await axios.get(`${API_URL}/impuestos/listaImpuestos`)
            const data = await response.data
            setImpuestos(data)
            message.success("Impuestos obtenidos correctamente")
        } catch (error) {
            message.error("Error al obtener los impuestos")
        }
    }

    return (
        <div>
            <h1>Lista de contribuyentes</h1>
            <Button type="primary" onClick={handleGetImpuestos}>Obtener impuestos</Button>
            <Table
                columns={columns}
                dataSource={impuestos}
            />
        </div>
    )
}

export default Home
