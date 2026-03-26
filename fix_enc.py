import os
import traceback

os.chdir(r"C:\Users\Windows 11\Downloads\Antigravity\curriculo_repo\curriculo-main")

try:
    with open('index.html', 'r', encoding='utf-8') as f:
        html = f.read()
    
    html = html.replace('\ufeff', '')
    
    if "Ã£" in html or "Ã§" in html or "Ã©" in html or "Ã­" in html:
        html = html.encode('latin-1', errors='ignore').decode('utf-8', errors='ignore')

    with open('index.html', 'w', encoding='utf-8') as f:
        f.write(html)
        
    print('SUCCESS index.html')
except Exception as e:
    print('ERROR index.html:', traceback.format_exc())

# Next, run translations on the cleaned HTML!
translations = {
    'en': {
        '>Sobre<': '>About<', '>Formação<': '>Education<', '>Publicações<': '>Publications<', '>Projetos<': '>Projects<', '>Atividades<': '>Activities<', '>Contato<': '>Contact<',
        'Tema:': 'Theme:', 'Escuro': 'Dark', 'Claro': 'Light', 'Idioma:': 'Language:',
        'Doutorando em Química Biológica | Mestre em Química Biológica | Especialista em Biotecnologia | Biólogo': 'PhD Candidate in Biological Chemistry | MSc in Biological Chemistry | Specialist in Biotechnology | Biologist',
        'Pesquisador dedicado à prospecção de produtos naturais com atividade biológica, com ênfase no combate à resistência bacteriana. Minha pesquisa integra a caracterização química de bioprodutos, especialmente de abelhas nativas sem ferrão (Meliponini), com ensaios microbiológicos avançados para avaliar a inibição de mecanismos de resistência, como bombas de efluxo. Utilizo uma abordagem multidisciplinar que combina técnicas de microbiologia clássica com ferramentas computacionais de ponta, incluindo docagem e dinâmica molecular <i>in silico</i>, para elucidar as interações entre compostos naturais e alvos moleculares bacterianos.': 'Researcher dedicated to the bioprospection of natural products with biological activity, focusing on combating bacterial resistance. My research integrates the chemical characterization of bioproducts, especially from stingless bees (Meliponini), with advanced microbiological assays to evaluate the inhibition of resistance mechanisms, such as efflux pumps. I use a multidisciplinary approach combining classical microbiology techniques with computational tools, including docking and molecular dynamics <i>in silico</i>, to elucidate the interactions between natural compounds and bacterial molecular targets.',
        'Formação Acadêmica': 'Academic Education',
        'Universidade Regional do Cariri (URCA)': 'Regional University of Cariri (URCA)',
        'Doutorado em Química Biológica': 'PhD in Biological Chemistry',
        'Mestrado em Química Biológica': 'Master in Biological Chemistry',
        'Graduação em Ciências Biológicas': 'Bachelor in Biological Sciences',
        'Especialização em Biotecnologia': 'Specialization in Biotechnology',
        'Formação Pedagógica em Ciências Biológicas': 'Pedagogical Training in Biological Sciences',
        'Dissertação:': 'Thesis:', 'TCC:': 'Final Project:',
        'Trabalho de conclusão: Instituição dispensa a defesa de TCC ou similar': 'Final Project: Institution waives the defense of the thesis or similar',
        'Trabalho de conclusão: Em andamento': 'Final Project: In progress',
        'Métricas de Citação': 'Citation Metrics',
        'Total de trabalhos publicados': 'Total publications',
        'Publicações Científicas': 'Scientific Publications',
        'Artigos Completos em Periódicos': 'Articles in Journals',
        'Ver Artigo (DOI)': 'View Article (DOI)',
        'Capítulos de Livros': 'Book Chapters',
        'Ver Capítulo (DOI)': 'View Chapter (DOI)',
        'Projetos de Pesquisa': 'Research Projects',
        'Afiliação': 'Affiliation',
        'Sendo orientado pelo Prof. Dr. Francisco Assis Bezerra da Cunha': 'Under the guidance of Prof. Dr. Francisco Assis Bezerra da Cunha',
        'Informações': 'Information',
        'Período:': 'Period:', 'Descrição:': 'Description:',
        'Atividades e Formação Complementar': 'Activities and Complementary Education',
        'Revisor de Periódico': 'Journal Reviewer',
        'Membro de Banca Avaliadora': 'Examining Board Member',
        'Organização de Eventos': 'Event Organization',
        'Formação Complementar': 'Complementary Education',
        'Todos os direitos reservados.': 'All rights reserved.',
        'Baixar em PDF': 'Download PDF',
        'Imprimir página': 'Print page'
    },
    'es': {
        '>Sobre<': '>Sobre Mí<', '>Formação<': '>Educación<', '>Publicações<': '>Publicaciones<', '>Projetos<': '>Proyectos<', '>Atividades<': '>Actividades<', '>Contato<': '>Contacto<',
        'Tema:': 'Tema:', 'Escuro': 'Oscuro', 'Claro': 'Claro', 'Idioma:': 'Idioma:',
        'Doutorando em Química Biológica | Mestre em Química Biológica | Especialista em Biotecnologia | Biólogo': 'Estudiante de Doctorado en Química Biológica | Máster en Química Biológica | Especialista en Biotecnología | Biólogo',
        'Pesquisador dedicado à prospecção de produtos naturais com atividade biológica, com ênfase no combate à resistência bacteriana. Minha pesquisa integra a caracterização química de bioprodutos, especialmente de abelhas nativas sem ferrão (Meliponini), com ensaios microbiológicos avançados para avaliar a inibição de mecanismos de resistência, como bombas de efluxo. Utilizo uma abordagem multidisciplinar que combina técnicas de microbiologia clássica com ferramentas computacionais de ponta, incluindo docagem e dinâmica molecular <i>in silico</i>, para elucidar as interações entre compostos naturais e alvos moleculares bacterianos.': 'Investigador dedicado a la bioprospección de productos naturales con actividad biológica, con énfasis en combatir la resistencia bacteriana. Mi investigación integra la caracterización química de bioproductos, especialmente de abejas sin aguijón (Meliponini), con ensayos microbiológicos avanzados para evaluar la inhibición de mecanismos de resistencia, como las bombas de eflujo. Utilizo un enfoque multidisciplinario combinando técnicas de microbiología clásica con herramientas computacionales, incluyendo acoplamiento y dinámica molecular <i>in silico</i>, para elucidar interacciones entre compuestos naturales y dianas moleculares.',
        'Formação Acadêmica': 'Formación Académica',
        'Universidade Regional do Cariri (URCA)': 'Universidad Regional de Cariri (URCA)',
        'Doutorado em Química Biológica': 'Doctorado en Química Biológica',
        'Mestrado em Química Biológica': 'Máster en Química Biológica',
        'Graduação em Ciências Biológicas': 'Grado en Ciencias Biológicas',
        'Especialização em Biotecnologia': 'Especialización en Biotecnología',
        'Formação Pedagógica em Ciências Biológicas': 'Formación Pedagógica en Ciencias Biológicas',
        'Dissertação:': 'Tesis:', 'TCC:': 'Proyecto Final:',
        'Trabalho de conclusão: Instituição dispensa a defesa de TCC ou similar': 'Proyecto Final: La institución exime la defensa de TCC o similar',
        'Trabalho de conclusão: Em andamento': 'Proyecto Final: En curso',
        'Métricas de Citação': 'Métricas de Citación',
        'Total de trabalhos publicados': 'Total de publicaciones',
        'Publicações Científicas': 'Publicaciones Científicas',
        'Artigos Completos em Periódicos': 'Artículos en Revistas',
        'Ver Artigo (DOI)': 'Ver Artículo (DOI)',
        'Capítulos de Livros': 'Capítulos de Libros',
        'Ver Capítulo (DOI)': 'Ver Capítulo (DOI)',
        'Projetos de Pesquisa': 'Proyectos de Investigación',
        'Afiliação': 'Afiliación',
        'Sendo orientado pelo Prof. Dr. Francisco Assis Bezerra da Cunha': 'Bajo la dirección del Prof. Dr. Francisco Assis Bezerra da Cunha',
        'Informações': 'Información',
        'Período:': 'Período:', 'Descrição:': 'Descripción:',
        'Atividades e Formação Complementar': 'Actividades y Formación Complementaria',
        'Revisor de Periódico': 'Revisor de Revista',
        'Membro de Banca Avaliadora': 'Miembro de Tribunal',
        'Organização de Eventos': 'Organización de Eventos',
        'Formação Complementar': 'Formación Complementaria',
        'Todos os direitos reservados.': 'Todos los derechos reservados.',
        'Baixar em PDF': 'Descargar PDF',
        'Imprimir página': 'Imprimir página'
    },
    'fr': {
        '>Sobre<': '>À propos<', '>Formação<': '>Formation<', '>Publicações<': '>Publications<', '>Projetos<': '>Projets<', '>Atividades<': '>Activités<', '>Contato<': '>Contact<',
        'Tema:': 'Thème:', 'Escuro': 'Sombre', 'Claro': 'Clair', 'Idioma:': 'Langue:',
        'Doutorando em Química Biológica | Mestre em Química Biológica | Especialista em Biotecnologia | Biólogo': 'Doctorant en Chimie Biologique | Master en Chimie Biologique | Spécialiste en Biotechnologie | Biologiste',
        'Pesquisador dedicado à prospecção de produtos naturais com atividade biológica, com ênfase no combate à resistência bacteriana. Minha pesquisa integra a caracterização química de bioprodutos, especialmente de abelhas nativas sem ferrão (Meliponini), com ensaios microbiológicos avançados para avaliar a inibição de mecanismos de resistência, como bombas de efluxo. Utilizo uma abordagem multidisciplinar que combina técnicas de microbiologia clássica com ferramentas computacionais de ponta, incluindo docagem e dinâmica molecular <i>in silico</i>, para elucidar as interações entre compostos naturais e alvos moleculares bacterianos.': "Chercheur dédié à la bioprospection de produits naturels à activité biologique, axé sur la lutte contre la résistance bactérienne. Ma recherche intègre la caractérisation chimique de bioproduits, en particulier des abeilles sans dard (Meliponini), avec des tests microbiologiques avancés pour évaluer l'inhibition des mécanismes de résistance. J'utilise une approche multidisciplinaire combinant microbiologie classique et outils informatiques, y compris l'amarrage et la dynamique moléculaire <i>in silico</i>, pour élucider les interactions.",
        'Formação Acadêmica': 'Formation Académique',
        'Universidade Regional do Cariri (URCA)': 'Université Régionale de Cariri (URCA)',
        'Doutorado em Química Biológica': 'Doctorat en Chimie Biologique',
        'Mestrado em Química Biológica': 'Master en Chimie Biologique',
        'Graduação em Ciências Biológicas': 'Licence en Sciences Biologiques',
        'Especialização em Biotecnologia': 'Spécialisation en Biotechnologie',
        'Formação Pedagógica em Ciências Biológicas': 'Formation Pédagogique en Sciences Biologiques',
        'Dissertação:': 'Thèse:', 'TCC:': 'Projet Final:',
        "Trabalho de conclusão: Instituição dispensa a defesa de TCC ou similar": "Projet Final: L'institution dispense de la soutenance du TCC ou similaire",
        "Trabalho de conclusão: Em andamento": "Projet Final: En cours",
        'Métricas de Citação': 'Métriques de Citation',
        'Total de trabalhos publicados': 'Total des publications',
        'Publicações Científicas': 'Publications Scientifiques',
        'Artigos Completos em Periódicos': 'Articles dans des Revues',
        'Ver Artigo (DOI)': 'Voir Article (DOI)',
        'Capítulos de Livros': 'Chapitres de Livres',
        'Ver Capítulo (DOI)': 'Voir Chapitre (DOI)',
        'Projetos de Pesquisa': 'Projets de Recherche',
        'Afiliação': 'Affiliation',
        'Sendo orientado pelo Prof. Dr. Francisco Assis Bezerra da Cunha': 'Sous la direction du Prof. Dr. Francisco Assis Bezerra da Cunha',
        'Informações': 'Information',
        'Período:': 'Période:', 'Descrição:': 'Description:',
        'Atividades e Formação Complementar': 'Activités et Formation Complémentaire',
        'Revisor de Periódico': 'Réviseur de Revue',
        'Membro de Banca Avaliadora': "Membre du Jury d'examen",
        'Organização de Eventos': "Organisation d'Événements",
        'Formação Complementar': 'Formation Complémentaire',
        'Todos os direitos reservados.': 'Tous droits réservés.',
        'Baixar em PDF': 'Télécharger PDF',
        'Imprimir página': 'Imprimer la page'
    },
    'de': {
        '>Sobre<': '>Über mich<', '>Formação<': '>Ausbildung<', '>Publicações<': '>Publikationen<', '>Projetos<': '>Projekte<', '>Atividades<': '>Aktivitäten<', '>Contato<': '>Kontakt<',
        'Tema:': 'Thema:', 'Escuro': 'Dunkel', 'Claro': 'Hell', 'Idioma:': 'Sprache:',
        'Doutorando em Química Biológica | Mestre em Química Biológica | Especialista em Biotecnologia | Biólogo': 'Doktorand in Biologischer Chemie | Master in Biologischer Chemie | Spezialist für Biotechnologie | Biologe',
        'Pesquisador dedicado à prospecção de produtos naturais com atividade biológica, com ênfase no combate à resistência bacteriana. Minha pesquisa integra a caracterização química de bioprodutos, especialmente de abelhas nativas sem ferrão (Meliponini), com ensaios microbiológicos avançados para avaliar a inibição de mecanismos de resistência, como bombas de efluxo. Utilizo uma abordagem multidisciplinar que combina técnicas de microbiologia clássica com ferramentas computacionais de ponta, incluindo docagem e dinâmica molecular <i>in silico</i>, para elucidar as interações entre compostos naturais e alvos moleculares bacterianos.': 'Forscher, der sich der Bioprospektion von Naturstoffen mit biologischer Aktivität widmet. Meine Forschung verbindet die chemische Charakterisierung von Bioprodukten, insbesondere von stachellosen Bienen (Meliponini), mit fortschrittlichen mikrobiologischen Tests zur Bewertung der Hemmung von Resistenzmechanismen wie Effluxpumpen. Ich verwende einen interdisziplinären Ansatz, der klassische Mikrobiologie-Techniken mit computergestützten Werkzeugen wie molekularem Docking und Dynamik <i>in silico</i> kombiniert.',
        'Formação Acadêmica': 'Akademische Ausbildung',
        'Universidade Regional do Cariri (URCA)': 'Regionale Universität von Cariri (URCA)',
        'Doutorado em Química Biológica': 'Doktor in Biologischer Chemie',
        'Mestrado em Química Biológica': 'Master in Biologischer Chemie',
        'Graduação em Ciências Biológicas': 'Bachelor in Biowissenschaften',
        'Especialização em Biotecnologia': 'Spezialisierung in Biotechnologie',
        'Formação Pedagógica em Ciências Biológicas': 'Pädagogische Ausbildung in Biowissenschaften',
        'Dissertação:': 'Dissertation:', 'TCC:': 'Abschlussarbeit:',
        'Trabalho de conclusão: Instituição dispensa a defesa de TCC ou similar': 'Abschlussarbeit: Die Institution verzichtet auf die Verteidigung des TCC oder Ähnliches',
        'Trabalho de conclusão: Em andamento': 'Abschlussarbeit: In Bearbeitung',
        'Métricas de Citação': 'Zitationsmetriken',
        'Total de trabalhos publicados': 'Gesamte Publikationen',
        'Publicações Científicas': 'Wissenschaftliche Publikationen',
        'Artigos Completos em Periódicos': 'Zeitschriftenartikel',
        'Ver Artigo (DOI)': 'Artikel ansehen (DOI)',
        'Capítulos de Livros': 'Buchkapitel',
        'Ver Capítulo (DOI)': 'Kapitel ansehen (DOI)',
        'Projetos de Pesquisa': 'Forschungsprojekte',
        'Afiliação': 'Zugehörigkeit',
        'Sendo orientado pelo Prof. Dr. Francisco Assis Bezerra da Cunha': 'Unter der Leitung von Prof. Dr. Francisco Assis Bezerra da Cunha',
        'Informações': 'Informationen',
        'Período:': 'Zeitraum:', 'Descrição:': 'Beschreibung:',
        'Atividades e Formação Complementar': 'Aktivitäten und Zusätzliche Ausbildung',
        'Revisor de Periódico': 'Zeitschriftenprüfer',
        'Membro de Banca Avaliadora': 'Prüfungsausschussmitglied',
        'Organização de Eventos': 'Veranstaltungsorganisation',
        'Formação Complementar': 'Zusätzliche Ausbildung',
        'Todos os direitos reservados.': 'Alle Rechte vorbehalten.',
        'Baixar em PDF': 'PDF herunterladen',
        'Imprimir página': 'Seite drucken'
    }
}

for lang, trans_dict in translations.items():
    lang_text = html
    # Set the 'active' class on the current language link
    lang_text = lang_text.replace('class="active">Português', '>Português')
    lang_text = lang_text.replace(f'href="index-{lang}.html"', f'href="index-{lang}.html" class="active"')
    
    for pt, trans in trans_dict.items():
        lang_text = lang_text.replace(pt, trans)
    
    with open(f'index-{lang}.html', 'w', encoding='utf-8') as f:
        f.write(lang_text)

print("Translated files created and mojibake fixed.")



