const z = require('zod');

const conversionSchema = z.object({
    unidad: z.enum(['m', 'cm', 'km'], 'Solo pueden ser esta unidades'),
    numero: z.number().positive('El numero debe ser positivo'),
    convertir_a: z.enum(['m', 'cm', 'km'], 'Solo pueden ser esta unidades')
})


module.exports = { conversionSchema }