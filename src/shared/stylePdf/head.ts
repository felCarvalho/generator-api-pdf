export const headHtml = (
  data: unknown,
  header: string,
  main: string,
  footer: string,
) => `
  <!DOCTYPE html><html lang="pt-BR">
  <head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Escala Mensal por Ministério — PDF (Tailwind CSS)</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link href="https://fonts.googleapis.com/css2?family=Merriweather:wght@700&amp;display=swap" rel="stylesheet">
  <link href="https://fonts.googleapis.com/css2?family=Source+Sans+3:wght@400;600&amp;display=swap" rel="stylesheet">
  <link href="https://fonts.googleapis.com/css2?family=Fira+Code:wght@500&amp;display=swap" rel="stylesheet">
  <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=block" rel="stylesheet">
  <style>
    .material-symbols-outlined {
      display: inline-block; width: 1em; height: 1em; line-height: 1 !important;
      box-sizing: content-box; overflow: hidden; white-space: nowrap; direction: ltr; vertical-align: middle;
    }
    @page {
      size: A4 portrait;
      margin: 10mm;
    }
    @media print {
      html, body {
        background: #FFFFFF !important;
        margin: 0 !important;
        padding: 0 !important;
        -webkit-print-color-adjust: exact;
        print-color-adjust: exact;
      }
      .print-wrapper {
        min-height: auto !important;
        padding: 0 !important;
      }
      .print-sheet {
        max-width: none !important;
        width: 100% !important;
        border: none !important;
        border-radius: 0 !important;
        box-shadow: none !important;
      }
      header, footer, .print-row {
        break-inside: avoid;
        page-break-inside: avoid;
      }
    }
  </style>
</head>
<body class="bg-[#FFF8F7] text-[#241918] font-[&#39;Source_Sans_3&#39;,sans-serif] antialiased">
  <div class="print-wrapper min-h-[884px] w-full py-4 px-4 flex flex-col items-center justify-start" data-stitch-vh="min-h-[884px]===min-h-screen">
    <div class="print-sheet w-full max-w-3xl bg-white text-[#241918] rounded-xl border border-[#DEC0BD] shadow-sm overflow-hidden flex flex-col">
    ${header}${main}${footer}</div>
  </div>
</body>
</html>
`;
