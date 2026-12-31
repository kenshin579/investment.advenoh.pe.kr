import { openSync, readSync, closeSync } from 'node:fs';
import { join } from 'node:path';

/** 세로가 가로의 이 배를 넘으면 폰 화면을 찍은 그림으로 보고 작게 보인다 */
const PHONE_RATIO = 1.8;

/** 글 폴더에 있는 PNG 의 크기. 다른 형식이거나 바깥 그림이면 알 수 없다 */
function pngSize(src: string): { width: number; height: number } | undefined {
  if (!src.startsWith('/contents/') || !src.toLowerCase().endsWith('.png')) return undefined;
  // PNG 는 앞 24바이트 안에 가로와 세로가 있다
  const head = Buffer.alloc(24);
  const file = openSync(join(process.cwd(), decodeURIComponent(src)), 'r');
  readSync(file, head, 0, 24, 0);
  closeSync(file);
  return { width: head.readUInt32BE(16), height: head.readUInt32BE(20) };
}

/** 본문의 그림. 크기를 미리 적어 두어 그림이 늦게 와도 글이 밀리지 않게 한다 */
export function ArticleImage({ src = '', alt = '', title }: { src?: string; alt?: string; title?: string }) {
  const size = pngSize(src);
  const isPhone = size !== undefined && size.height / size.width > PHONE_RATIO;
  // 편집기가 파일 이름을 그대로 넣은 설명은 읽어 줄 내용이 없다
  const fileName = src.split('/').at(-1)?.replace(/\.\w+$/, '');

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt === fileName ? '' : alt}
      title={title}
      {...size}
      loading="lazy"
      decoding="async"
      className={isPhone ? 'max-w-[min(400px,100%)]' : undefined}
    />
  );
}
