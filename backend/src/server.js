require('dotenv').config()
const express = require('express')
const cors = require('cors')
const { MercadoPagoConfig, Preference } = require('mercadopago')

const app = express()
app.use(cors())
app.use(express.json())

const client = new MercadoPagoConfig({
  accessToken: process.env.MP_ACCESS_TOKEN
})

app.post('/crear-pago', async (req, res) => {
  try {
    const preference = new Preference(client)

    const result = await preference.create({
      body: {
        items: [
          {
            title: 'Entrada Peleas Underground',
            quantity: 1,
            unit_price: 10000
          }
        ],
        back_urls: {
          success: 'http://localhost:5173/success',
          failure: 'http://localhost:5173/failure'
        },
        auto_return: 'approved'
      }
    })

    res.json({ init_point: result.init_point })
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: 'Error al crear el pago' })
  }
})

app.listen(3000, () => {
  console.log('Backend corriendo en puerto 3000')
})
