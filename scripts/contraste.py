#!/usr/bin/env python3
"""Calcule o contraste entre duas cores sRGB opacas pela fórmula WCAG."""

import argparse
import math
import re


def parse_color(value):
    value = value.strip().lower()
    if re.fullmatch(r"#[0-9a-f]{3}(?:[0-9a-f]{3})?", value):
        digits = value[1:]
        if len(digits) == 3:
            digits = "".join(char * 2 for char in digits)
        return tuple(int(digits[i:i + 2], 16) / 255 for i in (0, 2, 4))

    message = ("Use #rgb, #rrggbb ou rgb() com três canais sRGB opacos. "
               "Com transparência, componha a cor sobre o fundo real primeiro.")
    match = re.fullmatch(r"rgba?\(([^()]*)\)", value)
    if not match:
        raise argparse.ArgumentTypeError(message)
    body = match[1]
    if "," in body:
        channels = [part.strip() for part in body.split(",")]
        alpha = channels.pop() if len(channels) == 4 else None
        if len({c.endswith("%") for c in channels}) > 1:
            raise argparse.ArgumentTypeError(message)
    else:
        colors, slash, opacity = body.partition("/")
        channels = colors.split()
        alpha = opacity.strip() if slash else None
    number = r"[+-]?(?:\d*\.\d+|\d+)(?:e[+-]?\d+)?%?"
    if alpha is not None and (not re.fullmatch(number, alpha)
                              or float(alpha.rstrip("%")) != (100 if alpha.endswith("%") else 1)):
        raise argparse.ArgumentTypeError(message)
    if len(channels) != 3 or any(not re.fullmatch(number, c) for c in channels):
        raise argparse.ArgumentTypeError(message)
    result = tuple(float(c.rstrip("%")) / (100 if c.endswith("%") else 255) for c in channels)
    if any(not 0 <= c <= 1 for c in result):
        raise argparse.ArgumentTypeError("Use canais de 0 a 255 ou de 0% a 100%.")
    return result


def luminance(channels):
    linear = [c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4 for c in channels]
    return sum(c * weight for c, weight in zip(linear, (0.2126, 0.7152, 0.0722)))


def main():
    parser = argparse.ArgumentParser(
        description=__doc__,
        epilog="Sobre imagem ou gradiente, teste as combinações de pior contraste.",
    )
    parser.add_argument("frente", type=parse_color)
    parser.add_argument("fundo", type=parse_color)
    parser.add_argument("--tamanho-px", type=float, help="Tamanho do texto em px CSS")
    parser.add_argument("--peso", type=float, help="Peso CSS do texto (padrão 400)")
    args = parser.parse_args()
    if args.peso is not None and (args.tamanho_px is None or not 1 <= args.peso <= 1000):
        parser.error("--peso exige --tamanho-px e um valor de 1 a 1000.")
    if args.tamanho_px is not None and (not math.isfinite(args.tamanho_px) or args.tamanho_px <= 0):
        parser.error("--tamanho-px precisa ser um número positivo finito.")

    dark, light = sorted((luminance(args.frente), luminance(args.fundo)))
    ratio = (light + 0.05) / (dark + 0.05)
    print(f"Razão aproximada {ratio:.4f}:1. Comparação feita antes do arredondamento.")
    checks = [("Texto comum", 4.5), ("Texto grande", 3.0),
              ("Informação visual de componente ou gráfico, contra a cor adjacente", 3.0)]
    if args.tamanho_px is not None:
        large = args.tamanho_px >= 24 or ((args.peso or 400) >= 700 and args.tamanho_px >= 14 * 96 / 72)
        checks.append(("Texto informado", 3.0 if large else 4.5))
    for label, threshold in checks:
        result = "atinge" if ratio >= threshold else "abaixo de"
        print(f"{label}: {result} {threshold:g}:1")


if __name__ == "__main__":
    main()
