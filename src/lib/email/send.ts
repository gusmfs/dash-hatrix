import { Resend } from "resend";

const FROM = "Hatrix Dashboard <noreply@hatrix.app>";
const ADMIN_EMAIL = "oigostavo@gmail.com";

function getResend() {
  if (!process.env.RESEND_API_KEY) throw new Error("RESEND_API_KEY não configurada");
  return new Resend(process.env.RESEND_API_KEY);
}

export async function sendLowResponseRateAlert(rate: number) {
  const resend = getResend();
  await resend.emails.send({
    from: FROM,
    to: ADMIN_EMAIL,
    subject: `⚠️ Taxa de resposta baixa: ${rate}%`,
    html: `
      <div style="font-family:sans-serif;max-width:480px;margin:auto">
        <h2 style="color:#f97316">Alerta: taxa de resposta abaixo do target</h2>
        <p>A taxa de resposta das últimas 24h está em <strong>${rate}%</strong>, abaixo do target de 12%.</p>
        <p>Acesse o dashboard para verificar as campanhas em andamento.</p>
      </div>
    `,
  });
}

export async function sendPremiumLeadAlert(leadName: string, score: number) {
  const resend = getResend();
  await resend.emails.send({
    from: FROM,
    to: ADMIN_EMAIL,
    subject: `🚀 Lead premium detectado: ${leadName}`,
    html: `
      <div style="font-family:sans-serif;max-width:480px;margin:auto">
        <h2 style="color:#f97316">Lead de alto valor detectado</h2>
        <p><strong>${leadName}</strong> foi identificado com potencial estimado de <strong>R$ ${score.toLocaleString("pt-BR")}/mês</strong>.</p>
        <p>Acesse o dashboard para priorizar este lead.</p>
      </div>
    `,
  });
}
