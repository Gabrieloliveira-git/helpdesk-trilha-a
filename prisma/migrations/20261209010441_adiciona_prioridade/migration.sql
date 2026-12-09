-- CreateEnum
CREATE TYPE "Prioridade" AS ENUM ('BAIXA', 'MEDIA', 'ALTA', 'CRITICA');

-- AlterTable
ALTER TABLE "Chamado" ADD COLUMN     "prioridade" "Prioridade" NOT NULL DEFAULT 'MEDIA';

-- CreateIndex
CREATE INDEX "Chamado_prioridade_status_idx" ON "Chamado"("prioridade", "status");
