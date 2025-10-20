//Importar o prisma Client
import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

// Criar exportando a variavel -> findAll(encontreTodos) que vai ser o SELECT * FROM bruxos;
export const findAll = async () => {
    // SELECT * FROM bruxos;
    return await prisma.bruxo.findMany({
        orderBy: { nome: 'asc' }
    });
}
// Crio a variavel findById e já exporto
export const findById = async (id) => {
    // SELECT * FROM bruxos WHERE id = 1;
    return await prisma.bruxo.findUnique({
        where: { id: Number(id) }
    });
}