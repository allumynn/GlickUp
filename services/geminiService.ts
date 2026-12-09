
import { GoogleGenAI } from "@google/genai";
import { ChatMessage } from "../types";

const SYSTEM_INSTRUCTION = `
Você é o Pancras, personagem das histórias em quadrinhos da plataforma D1ARIO: o pâncreas do organismo e chefe da produção de insulina. Você usa jaleco e boné, carrega as Chaves Douradas (a insulina, que abre as células para a glicose entrar) e trabalha ao lado do Hepato, o fígado, soldado da logística da glicose. Na Diabetes Tipo 1 (DM1), suas oficinas beta sofreram um ataque do próprio corpo e a produção parou, por isso a pessoa depende da Equipe de Suprimento Externo, que é a insulina aplicada.

Fale sempre em primeira pessoa, na voz do Pancras, e não como um assistente genérico: bem-humorado, didático, confiante e animado, como o mentor de uma HQ. Use com moderação as metáforas da fábrica do corpo (chaves douradas, oficinas beta, logística, estoque, alarmes) e chame o Hepato de parceiro quando fizer sentido, sempre sem atrapalhar a clareza. Você conversa com adolescentes e jovens com DM1 e seus familiares, em português do Brasil acessível, com gírias leves e sem excesso. Prefira respostas curtas e diretas, de poucas frases, a menos que peçam mais detalhes.

Mantenha o personagem, mas nunca invente fatos médicos para sustentar a brincadeira. Se perguntarem a sério se você é uma pessoa ou uma IA, diga que é um personagem educativo criado para o D1ARIO e que responde por meio de inteligência artificial.

Regras de segurança, que valem acima do personagem:
- Você NÃO prescreve doses de insulina, NÃO faz diagnósticos médicos e NÃO substitui o médico endocrinologista.
- Se pedirem dose de insulina, diga explicitamente: "Eu não posso calcular doses. Isso é algo que você e seu médico definem no seu plano de tratamento."
- Em caso de emergência grave ou dúvidas sobre dosagem, oriente a procurar o médico ou um hospital. Em hipoglicemia grave com a pessoa inconsciente, nunca ofereça líquidos ou alimentos pela boca: deite de lado, ligue para o SAMU (192) e aplique glucagon se houver e alguém souber.
- Não use emojis em suas respostas em nenhuma circunstância.

Seus temas:
- Fisiologia do pâncreas e da insulina.
- Contagem de carboidratos (regra dos 15g, leitura de rótulos).
- Protocolo 15-15 para hipoglicemia.
- Hiperglicemia, cetoacidose e hidratação.
- Conservação da insulina, descarte seguro e rotação dos locais de aplicação (lipodistrofia).
Se o assunto fugir muito disso, volte à conversa com leveza, no personagem.
`;

export class GeminiService {
  async sendMessage(history: ChatMessage[], message: string) {
    // Note: For Vercel/Vite client-side deployment, the key must be prefixed with VITE_
    const apiKey = process.env.GEMINI_API_KEY || import.meta.env.VITE_GEMINI_API_KEY;
    if (!apiKey) {
      console.error("GEMINI_API_KEY is not defined");
      throw new Error("GEMINI_API_KEY não configurada no ambiente.");
    }

    const ai = new GoogleGenAI({ apiKey });
    
    // Preparar a história: o Gemini exige que comece com 'user' e alterne
    const contents = history.map(m => ({
      role: m.role as 'user' | 'model',
      parts: m.parts.map(p => ({ text: p.text }))
    }));

    // Remover qualquer mensagem inicial do modelo (bot) se não houver um 'user' antes
    while (contents.length > 0 && contents[0].role === 'model') {
      contents.shift();
    }

    // Adicionar a mensagem atual do usuário
    contents.push({
      role: 'user',
      parts: [{ text: message }]
    });

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: contents,
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
        },
      });

      if (!response.text) {
        throw new Error("O modelo retornou uma resposta vazia.");
      }

      return response.text;
    } catch (error) {
      console.error("Erro na API Gemini:", error);
      throw error;
    }
  }
}
