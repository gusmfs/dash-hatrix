import Anthropic from "@anthropic-ai/sdk";
import { createServiceClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  const { url, name, niche, city, notes } = await request.json();

  const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

  const prompt = `Você é um especialista em diagnóstico de presença digital para pequenas e médias empresas brasileiras.

Analise o seguinte negócio e forneça um diagnóstico completo:

**Nome:** ${name}
**URL:** ${url || "Não fornecida"}
**Nicho:** ${niche || "Não informado"}
**Cidade:** ${city || "Não informada"}
**Observações:** ${notes || "Nenhuma"}

Forneça:
1. Pontos fortes do negócio (digital e offline)
2. Oportunidades de melhoria digital
3. Canais recomendados para prospecção/vendas
4. Estimativa de potencial de receita mensal
5. Próximos passos recomendados

Seja direto, prático e específico para o contexto brasileiro.`;

  const stream = await anthropic.messages.stream({
    model: "claude-sonnet-4-6",
    max_tokens: 1500,
    messages: [{ role: "user", content: prompt }],
  });

  const readable = new ReadableStream({
    async start(controller) {
      let fullText = "";
      for await (const chunk of stream) {
        if (chunk.type === "content_block_delta" && chunk.delta.type === "text_delta") {
          controller.enqueue(new TextEncoder().encode(chunk.delta.text));
          fullText += chunk.delta.text;
        }
      }
      controller.close();
      // Save to agent_logs
      try {
        const supabase = await createServiceClient();
        await supabase.from("agent_logs").insert({
          agent: "diagnose-manual",
          status: "success",
          message: `Diagnóstico gerado para: ${name}`,
          metadata: { name, url, niche, city, result: fullText.slice(0, 500) },
        });
      } catch {}
    },
  });

  return new Response(readable, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Transfer-Encoding": "chunked" },
  });
}
