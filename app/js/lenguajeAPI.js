     // las credenciales se cargan desde config.js
      const endpoint = CONFIG.language.endpoint;
      const key = CONFIG.language.key;

      // Helper para hacer peticiones a Azure
      async function callAzureAI(url, body) {
        try {
          const response = await fetch(url, {
            method: "POST",
            headers: {
              "Ocp-Apim-Subscription-Key": key,
              "Content-Type": "application/json"
            },
            body: JSON.stringify(body)
          });
          
          if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
          }
          
          const data = await response.json();
          return data;
        } catch (error) {
          console.error('Error calling Azure AI:', error);
          throw error;
        }
      }

      // Funciones de Azure AI
      async function entityRecognition(text, language) {
        const url = `${endpoint}text/analytics/v3.1/entities/recognition/general`;
        const body = { documents: [{ id: "1", language: language, text: text }] };
        const data = await callAzureAI(url, body);
        return data.documents[0].entities;
      }

      async function recognizePII(text, language) {
        const url = `${endpoint}text/analytics/v3.1/entities/recognition/pii`;
        const body = { documents: [{ id: "1", language: language, text: text }] };
        const data = await callAzureAI(url, body);
        return {
          redactedText: data.documents[0].redactedText,
          entities: data.documents[0].entities
        };
      }

      async function entityLinking(text, language) {
        const url = `${endpoint}text/analytics/v3.1/entities/linking`;
        const body = { documents: [{ id: "1", language: language, text: text }] };
        const data = await callAzureAI(url, body);
        return data.documents[0].entities;
      }

      async function keyPhraseExtraction(text, language) {
        const url = `${endpoint}text/analytics/v3.1/keyPhrases`;
        const body = { documents: [{ id: "1", language: language, text: text }] };
        const data = await callAzureAI(url, body);
        return data.documents[0].keyPhrases;
      }

      // Función principal de análisis
      async function analyzeText() {
        const textInput = document.getElementById('textInput').value.trim();
        const analysisType = document.getElementById('analysisType').value;
        const language = document.getElementById('language').value;
        
        if (!textInput) {
          alert('Por favor, ingresa algún texto para analizar.');
          return;
        }
        
        if (textInput.length < 3) {
          alert('El texto debe tener al menos 3 caracteres.');
          return;
        }
        
        if (textInput.length > 5000) {
          alert('El texto no puede exceder los 5,000 caracteres.');
          return;
        }

        // Mostrar indicador de carga
        const resultsDiv = document.getElementById('resultsContent');
        resultsDiv.innerHTML = '<div class="text-center"><div class="spinner-border text-primary" role="status"><span class="visually-hidden">Analizando...</span></div><p class="mt-2">Analizando texto con Azure AI...</p></div>';
        document.getElementById('analysisResults').style.display = 'block';

        try {
          let results = {};
          
          if (analysisType === 'entities' || analysisType === 'all') {
            results.entities = await entityRecognition(textInput, language);
          }
          
          if (analysisType === 'pii' || analysisType === 'all') {
            results.pii = await recognizePII(textInput, language);
          }
          
          if (analysisType === 'linking' || analysisType === 'all') {
            results.linking = await entityLinking(textInput, language);
          }
          
          if (analysisType === 'keyphrases' || analysisType === 'all') {
            results.keyphrases = await keyPhraseExtraction(textInput, language);
          }
          
          displayResults(results, analysisType);
        } catch (error) {
          console.error('Error en el análisis:', error);
          resultsDiv.innerHTML = '<div class="alert alert-danger">Error al analizar el texto: ' + error.message + '</div>';
        }
      }

      // Función para mostrar resultados
      function displayResults(results, type) {
        const resultsDiv = document.getElementById('resultsContent');
        let html = '<div class="row g-3">';
        
        if (results.entities && results.entities.length > 0) {
          html += '<div class="col-12"><strong>Entidades Reconocidas:</strong><div class="mt-2">';
          results.entities.forEach(entity => {
            html += '<span class="badge bg-primary me-2 mb-1" title="Confianza: ' + (entity.confidenceScore * 100).toFixed(0) + '%">' + entity.text + ' (' + entity.category + (entity.subCategory ? '/' + entity.subCategory : '') + ')</span>';
          });
          html += '</div></div>';
        }
        
        if (results.pii) {
          html += '<div class="col-12"><strong>Información Personal Detectada:</strong><div class="mt-2">';
          html += '<div class="alert alert-info"><strong>Texto Redactado:</strong><br><em>' + results.pii.redactedText + '</em></div>';
          if (results.pii.entities.length > 0) {
            results.pii.entities.forEach(entity => {
              html += '<span class="badge bg-warning me-2 mb-1" title="Confianza: ' + (entity.confidenceScore * 100).toFixed(0) + '%">' + entity.category + ': ' + entity.text + '</span>';
            });
          } else {
            html += '<p>No se detectó información personal.</p>';
          }
          html += '</div></div>';
        }
        
        if (results.linking && results.linking.length > 0) {
          html += '<div class="col-12"><strong>Entidades Enlazadas:</strong><div class="mt-2">';
          results.linking.forEach(entity => {
            html += '<div class="mb-2"><a href="' + entity.url + '" target="_blank" class="text-decoration-none"><span class="badge bg-success me-2">' + entity.name + '</span></a><small class="text-muted">(' + entity.dataSource + ')</small></div>';
          });
          html += '</div></div>';
        }
        
        if (results.keyphrases && results.keyphrases.length > 0) {
          html += '<div class="col-12"><strong>Frases Clave:</strong><div class="mt-2">';
          results.keyphrases.forEach(phrase => {
            html += '<span class="badge bg-secondary me-2 mb-1">' + phrase + '</span>';
          });
          html += '</div></div>';
        }
        
        if (html === '<div class="row g-3">') {
          html += '<div class="col-12"><p class="text-muted">No se encontraron resultados para este análisis.</p></div>';
        }
        
        html += '</div>';
        resultsDiv.innerHTML = html;
        document.getElementById('analysisResults').style.display = 'block';
      }
      
      // Función para limpiar resultados
      function clearResults() {
        document.getElementById('textInput').value = '';
        document.getElementById('analysisResults').style.display = 'none';
      }
      
      // Función para cargar texto de ejemplo
      function loadSampleText() {
        const sampleTexts = [
          "Microsoft was founded by Bill Gates and Paul Allen on April 4, 1975. The company is headquartered in Redmond, Washington.",
          "A developer with SSN 859-98-0987 whose phone number is 800-102-1100 is building tools with our APIs.",
          "I had a wonderful trip to Seattle last week and visited the Space Needle.",
          "My cat might need to see a veterinarian because she has been acting strange lately."
        ];
        
        const randomText = sampleTexts[Math.floor(Math.random() * sampleTexts.length)];
        document.getElementById('textInput').value = randomText;
      }