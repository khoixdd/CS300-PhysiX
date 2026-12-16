import { Play } from 'lucide-react';
import { useState } from 'react';

import { useLocale } from '@/content/localize';

// Same-direction returns in pendulum-walkthrough.webm, including the two T presses.
const demoCrossings = [14.45, 15.9, 17.3, 18.72, 20.15, 21.57, 22.99, 24.4, 25.82, 27.25, 28.7];

export default function MeasurementDemo({ isOhms }: { isOhms: boolean }) {
    const { locale, localize } = useLocale();
    const [demoCount, setDemoCount] = useState(-1);
    const videoPath =
        import.meta.env.BASE_URL + 'media/' + (isOhms ? 'ohms-law' : 'pendulum') + '-walkthrough';
    return localize(
        <figure className="intro-demonstration">
            <figcaption>
                <Play size={17} aria-hidden="true" />
                <span>Watch one measurement</span>
                {!isOhms && demoCount >= 0 && (
                    <span className="demo-count" data-complete={demoCount === 10}>
                        {demoCount}/10 {locale === 'vi' ? 'chu kì' : 'cycles'}
                    </span>
                )}
            </figcaption>
            <video
                onTimeUpdate={
                    isOhms
                        ? undefined
                        : (event) => {
                              const time = event.currentTarget.currentTime;
                              setDemoCount(
                                  demoCrossings.findLastIndex((crossing) => time >= crossing),
                              );
                          }
                }
                controls
                playsInline
                preload="none"
                poster={`${videoPath}.jpg`}
                aria-label={
                    isOhms
                        ? 'Ohm’s law measurement demonstration'
                        : 'Pendulum measurement demonstration'
                }
            >
                <source src={`${videoPath}.webm`} type="video/webm" />
                <track
                    kind="captions"
                    srcLang="vi"
                    label="Tiếng Việt"
                    src={`${videoPath}.vi.vtt`}
                />
                <track
                    kind="captions"
                    srcLang="en"
                    label="English"
                    src={`${videoPath}.en.vtt`}
                    default={locale === 'en'}
                />
                {isOhms
                    ? 'Connect six wires and record the first reading at 2 V.'
                    : 'Prepare the trial, drag and release the bob, press T to start and stop, then confirm the reading.'}
            </video>
        </figure>,
    );
}
