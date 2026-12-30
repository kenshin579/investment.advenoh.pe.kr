// 서버 전용. 빌드 때 만들어 둔 투자 역사 자료를 읽는다
import { readFile } from 'fs/promises';
import { join } from 'path';
import type { TimelineEvent, TimelineSeriesFile } from '@/components/timeline/types';

async function loadJson<T>(name: string): Promise<T> {
  return JSON.parse(await readFile(join(process.cwd(), 'public', 'data', name), 'utf-8')) as T;
}

export async function getTimeline() {
  const [{ events }, { series }] = await Promise.all([
    loadJson<{ events: TimelineEvent[] }>('timeline.json'),
    loadJson<TimelineSeriesFile>('timeline-series.json'),
  ]);
  return { events, series };
}
