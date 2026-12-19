import QRCode from 'qrcode';
import type { Lote } from '../types/lote';
import { formatarDataCivil } from './data';

const CARACTERISTICA = '49535343-8841-43f4-a8d4-ecbe34729bb3';

async function desenharEtiqueta(lote: Lote): Promise<Uint8Array> {
    const canvas = document.createElement('canvas');
    canvas.width = 384;
    canvas.height = 240;
    const ctx = canvas.getContext('2d')!;
    ctx.fillStyle = '#fff';
    ctx.fillRect(0, 0, 384, 240);
    ctx.fillStyle = '#000';
    ctx.font = 'bold 24px sans-serif';
    ctx.fillText(lote.produtoNome.slice(0, 18), 20, 44);
    ctx.font = '22px sans-serif';
    ctx.fillText(`Lote ${lote.lote}`, 20, 82);
    ctx.fillText(`Val ${formatarDataCivil(lote.validade)}`, 20, 116);
    ctx.fillText(`${lote.quantidadeRecebida} ${lote.unidadeControleSnapshot}`, 20, 150);

    const qrUrl = await QRCode.toDataURL(lote.codigoUnico, { width: 140, margin: 0 });
    const qr = new Image();
    await new Promise<void>((resolve, reject) => {
        qr.onload = () => resolve();
        qr.onerror = () => reject(new Error('Falha ao gerar o QR.'));
        qr.src = qrUrl;
    });
    ctx.drawImage(qr, 238, 32, 126, 126);
    ctx.font = 'bold 18px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(lote.codigoUnico, 301, 186);
    ctx.textAlign = 'left';

    const { data } = ctx.getImageData(0, 0, 384, 240);
    const bytesPorLinha = 384 / 8;
    const raster = new Uint8Array(bytesPorLinha * 240);
    for (let y = 0; y < 240; y++) {
        for (let x = 0; x < 384; x++) {
            const i = (y * 384 + x) * 4;
            if (data[i] < 128) {
                raster[y * bytesPorLinha + (x >> 3)] |= 0x80 >> (x & 7);
            }
        }
    }

    const cabecalho = new Uint8Array([
        0x1b, 0x40,
        0x1d, 0x76, 0x30, 0x00,
        bytesPorLinha & 0xff, bytesPorLinha >> 8,
        240 & 0xff, 240 >> 8,
    ]);
    const saida = new Uint8Array(cabecalho.length + raster.length);
    saida.set(cabecalho);
    saida.set(raster, cabecalho.length);
    return saida;
}

export async function imprimirEtiquetaBluetooth(lote: Lote): Promise<void> {
    const bluetooth = (navigator as Navigator & { bluetooth?: any }).bluetooth;
    if (!bluetooth) throw new Error('Web Bluetooth não disponível neste navegador.');


    const SERVICO = '49535343-fe7d-4ae5-8fa9-9fafd205e455';

    const dispositivo = await bluetooth.requestDevice({
        filters: [{ namePrefix: 'KPrinter' }],
        optionalServices: [SERVICO],
    });
    const servidor = await dispositivo.gatt.connect();
    const servico = await servidor.getPrimaryService(SERVICO);
    const caracteristica = await servico.getCharacteristic(CARACTERISTICA);

    const dados = await desenharEtiqueta(lote);
    for (let i = 0; i < dados.length; i += 20) {
        await caracteristica.writeValueWithoutResponse(dados.slice(i, i + 20));
        await new Promise((resolve) => setTimeout(resolve, 10));
    }
}