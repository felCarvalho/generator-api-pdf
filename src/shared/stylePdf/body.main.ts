export const mainHtml = (data: unknown) => `
<main class="px-6 py-4 flex flex-col gap-2">
  <section aria-labelledby="sec-escala-mensal-tw" class="flex flex-col gap-1.5">
    <div class="flex items-center justify-between gap-2 pb-1">
      <h2 id="sec-escala-mensal-tw" class="text-lg font-semibold text-[#5F030A]">
        Programação do Mês
      </h2>
      <span class="text-xs font-semibold text-[#574240] tabular-nums">
        14 datas no mês
      </span>
    </div>

    <div class="rounded-lg border border-[#DEC0BD] overflow-hidden">
      <!-- Cabeçalho da Tabela -->
      <div class="hidden sm:grid grid-cols-12 bg-[#FFF0EF] border-b border-[#DEC0BD] px-4 py-1.5 gap-2">
        <span class="col-span-2 text-xs font-semibold uppercase text-[#574240]">Dia da Semana</span>
        <span class="col-span-2 text-xs font-semibold uppercase text-[#574240]">Data do Dia</span>
        <span class="col-span-4 text-xs font-semibold uppercase text-[#574240]">Responsável pelo Dia</span>
        <span class="col-span-4 text-xs font-semibold uppercase text-[#574240]">Programação do Dia</span>
      </div>

      <!-- Linhas da Escala -->
      <div class="divide-y divide-[#DEC0BD] bg-white">
        <div class="print-row grid grid-cols-1 sm:grid-cols-12 items-center px-4 py-1.5 gap-2">
          <div class="sm:col-span-2"><span class="text-xs font-semibold text-[#3E6A00]">Sábado</span></div>
          <div class="sm:col-span-2"><span class="font-[&#39;Fira_Code&#39;,monospace] text-xs font-medium text-[#5F030A] tabular-nums">02/01/2027</span></div>
          <div class="sm:col-span-4"><span class="text-[15px] text-[#241918]">Mariana Souza</span></div>
          <div class="sm:col-span-4"><span class="text-xs font-semibold text-[#574240]">Culto Divino — Louvor Congregacional</span></div>
        </div>
      </div>
    </div>
  </section>
</main>
`;
