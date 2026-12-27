export const headerHtml = (data: unknown) => `
  <header class="px-6 py-4 border-b border-[#DEC0BD] bg-white flex flex-col gap-2">
    <div class="flex flex-wrap items-start justify-between gap-2">
      <div class="flex items-center gap-2">
        <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#5F030A] text-white shrink-0" aria-hidden="true">
          <span class="material-symbols-outlined">church</span>
        </span>
        <div>
          <p class="text-xs font-semibold uppercase tracking-wide text-[#5F030A]">
            Igreja Adventista do Sétimo Dia — Central de Campinas
          </p>
          <p class="text-xs font-semibold text-[#574240]">
            Departamento: Ministério de Louvor
          </p>
        </div>
      </div>

      <span class="text-xs font-semibold text-[#574240] tabular-nums shrink-0">
        Criado em 25/12/2026
      </span>
    </div>

    <div class="flex flex-col gap-1">
      <h1 class="font-[&#39;Merriweather&#39;,serif] text-2xl font-bold leading-tight text-[#241918]">
        Escala Mensal — Ministério de Louvor
      </h1>
      <p class="text-[13px] font-semibold text-[#5F030A]">
        Referência: Janeiro / 2027 • Escala Oficial do Departamento
      </p>
      <p class="text-[15px] text-[#574240] max-w-prose">
        Escala mensal para organização dos cultos de sábado, domingo e quarta-feira, com os respectivos responsáveis e orientações do ministério.
      </p>
    </div>

    <!-- Campo estilizado único: Diretor e Vice-Diretor -->
    <div class="rounded-lg bg-[#FFF0EF] border border-[#DEC0BD] px-4 py-1.5 flex flex-wrap items-center justify-between gap-2">
      <div class="flex items-center gap-1.5">
        <span class="text-xs font-semibold uppercase text-[#574240]">Diretor:</span>
        <span class="text-[13px] font-semibold text-[#241918]">Pr. Carlos Eduardo Mendes</span>
      </div>
      <div class="flex items-center gap-1.5">
        <span class="text-xs font-semibold uppercase text-[#574240]">Vice-Diretor:</span>
        <span class="text-[13px] font-semibold text-[#241918]">Mariana Souza</span>
      </div>
    </div>
  </header>`;
