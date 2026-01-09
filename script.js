let estratti = [];
        let cartella = null;
        let segnati = null;
        
        // Crea tabellone
        for (let i = 1; i <= 90; i++) {
            const div = document.createElement('div');
            div.className = 'num';
            div.textContent = i;
            div.id = 'n' + i;
            document.getElementById('tabellone').appendChild(div);
        }
        
        // Genera cartella
        document.getElementById('genera').onclick = function() {
            const nome = document.getElementById('nome').value || 'Giocatore 1';
            
            // Crea cartella 3x9
            cartella = Array(3).fill().map(() => Array(9).fill(0));
            segnati = Array(3).fill().map(() => Array(9).fill(false));
            
            // Genera numeri per ogni colonna
            for (let col = 0; col < 9; col++) {
                const min = col * 10 + (col === 0 ? 1 : 0);
                const max = col * 10 + 9;
                const numeri = [];
                
                while (numeri.length < 3) {
                    const n = Math.floor(Math.random() * (max - min + 1)) + min;
                    if (!numeri.includes(n)) numeri.push(n);
                }
                
                numeri.sort((a, b) => a - b);
                
                for (let i = 0; i < 3; i++) {
                    cartella[i][col] = numeri[i];
                }
            }
            
            // Svuota 4 celle per riga (lascia 5 numeri)
            for (let riga = 0; riga < 3; riga++) {
                let vuoti = 0;
                while (vuoti < 4) {
                    const col = Math.floor(Math.random() * 9);
                    if (cartella[riga][col] !== 0) {
                        cartella[riga][col] = 0;
                        vuoti++;
                    }
                }
            }
            
            mostraCartella(nome);
        };
        
        // Mostra cartella
        function mostraCartella(nome) {
            let html = `<div class="cartella">
                <h3>${nome}</h3>
                <div class="griglia">`;
            
            for (let r = 0; r < 3; r++) {
                for (let c = 0; c < 9; c++) {
                    const num = cartella[r][c];
                    const classe = num === 0 ? 'cella vuota' : (segnati[r][c] ? 'cella segnato' : 'cella');
                    html += `<div class="${classe}">${num || ''}</div>`;
                }
            }
            
            html += `</div><div class="vincite" id="vincite"></div></div>`;
            document.getElementById('cartella-container').innerHTML = html;
        }
        
        // Controlla vincite
        function controllaVincite() {
            let vincite = [];
            
            // Controlla ogni riga
            for (let r = 0; r < 3; r++) {
                let cont = 0;
                for (let c = 0; c < 9; c++) {
                    if (cartella[r][c] !== 0 && segnati[r][c]) cont++;
                }
                
                if (cont === 5) vincite.push('CINQUINA');
                else if (cont === 4) vincite.push('QUATERNA');
                else if (cont === 3) vincite.push('TERNA');
                else if (cont === 2) vincite.push('AMBO');
            }
            
            // Controlla tombola (tutti i 15 numeri)
            let totali = 0;
            for (let r = 0; r < 3; r++) {
                for (let c = 0; c < 9; c++) {
                    if (cartella[r][c] !== 0 && segnati[r][c]) totali++;
                }
            }
            
            if (totali === 15) {
                vincite = [' TOMBOLA! '];
                mostraAnnuncio(' TOMBOLA! ');
            }
            
            document.getElementById('vincite').textContent = vincite.join(' - ');
        }
        
        // Mostra annuncio
        function mostraAnnuncio(testo) {
            const ann = document.getElementById('annuncio');
            ann.textContent = testo;
            ann.style.display = 'block';
            setTimeout(() => { ann.style.display = 'none'; }, 3000);
        }
        
        // Estrai numero
        document.getElementById('estrai').onclick = function() {
            if (!cartella) {
                alert('Prima genera una cartella!');
                return;
            }
            
            if (estratti.length === 90) {
                alert('Tutti i numeri estratti!');
                return;
            }
            
            let num;
            do {
                num = Math.floor(Math.random() * 90) + 1;
            } while (estratti.includes(num));
            
            estratti.push(num);
            
            document.getElementById('n' + num).className = 'num estratto';
            document.getElementById('ultimo').textContent = num;
            document.getElementById('cont').textContent = estratti.length;
            
            // Segna sulla cartella
            for (let r = 0; r < 3; r++) {
                for (let c = 0; c < 9; c++) {
                    if (cartella[r][c] === num) {
                        segnati[r][c] = true;
                    }
                }
            }
            
            mostraCartella(document.getElementById('nome').value || 'Giocatore 1');
            controllaVincite();
        };
        
        // Reset
        document.getElementById('reset').onclick = function() {
            estratti = [];
            cartella = null;
            segnati = null;
            
            document.getElementById('ultimo').textContent = '-';
            document.getElementById('cont').textContent = '0';
            document.getElementById('cartella-container').innerHTML = '';
            
            for (let i = 1; i <= 90; i++) {
                document.getElementById('n' + i).className = 'num';
            }
        };