"""Narración gratis con Supertonic (voz M1, español) para los vídeos del canal.

Uso:
  pip install supertonic
  python scripts/voz_supertonic.py guion.txt public/narraciones/<nombre>.mp3
  python scripts/voz_supertonic.py --texto "Hola..." salida.mp3

Opcional: --voz M1 (M1-M5, F1-F5), --velocidad 1.05, --pasos 8 (más = mejor calidad).
Escribe los números con palabras en el guion. Necesita ffmpeg para el MP3.
Licencia del modelo: OpenRAIL-M (uso comercial permitido).
"""
import argparse
import subprocess
import tempfile
from pathlib import Path

from supertonic import TTS


def main() -> None:
    p = argparse.ArgumentParser()
    p.add_argument("entrada", nargs="?", help="archivo .txt con el guion")
    p.add_argument("salida", help="ruta del .mp3 o .wav de salida")
    p.add_argument("--texto", help="texto directo en vez de archivo")
    p.add_argument("--voz", default="M1")
    p.add_argument("--velocidad", type=float, default=1.05)
    p.add_argument("--pasos", type=int, default=8)
    a = p.parse_args()

    texto = a.texto if a.texto else Path(a.entrada).read_text(encoding="utf-8")
    texto = " ".join(texto.split())

    tts = TTS(auto_download=True)
    estilo = tts.get_voice_style(voice_name=a.voz)
    wav, dur = tts.synthesize(texto, voice_style=estilo, lang="es", speed=a.velocidad, total_steps=a.pasos)

    salida = Path(a.salida)
    salida.parent.mkdir(parents=True, exist_ok=True)
    if salida.suffix.lower() == ".wav":
        tts.save_audio(wav, str(salida))
    else:
        with tempfile.TemporaryDirectory() as d:
            tmp = Path(d) / "voz.wav"
            tts.save_audio(wav, str(tmp))
            subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", str(tmp), "-b:a", "192k", str(salida)], check=True)
    print(f"{salida} ({float(dur[0]):.1f} s)")


if __name__ == "__main__":
    main()
