# Músicas dos temas próprios

Todas foram compostas para o ConviPlay em `scripts/musica-temas`: nenhuma copia uma música existente. Os instrumentos vêm do banco de sons FluidR3 GM, de licença MIT, que permite uso comercial.

- **Trocar uma música:** salve o MP3 novo nesta pasta com o mesmo nome. O site usa o arquivo sozinho. Prefira de 30 a 60 segundos, com volume perto de -18 LUFS, e guarde a licença.
- **Mudar a melodia:** edite `scripts/musica-temas/musicas.mjs` e rode `node scripts/musica-temas/compor.mjs <tema>`. Ele precisa do FluidSynth, do FluidR3_GM.sf2 e do FFmpeg; veja o começo do arquivo.
