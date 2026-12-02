import { Canvas, type CanvasProps } from '@react-three/fiber';
import { MonitorX } from 'lucide-react';
import { Component, type ReactNode, useState } from 'react';

import { useLocale } from '@/content/localize';

import { hasWebGL2 } from './webglSupport';

type Failure = 'unsupported' | 'failed' | 'lost';

/**
 * Message shown instead of a blank 3D view (Vision v2.6, Browser and Platform
 * Compatibility): it names the missing capability, says how to recover, and
 * notes that the controls beside the bench keep working.
 */
export function WebGLUnavailable({ reason }: { reason: Failure }) {
    const { locale } = useLocale();
    const vi = locale === 'vi';
    const title =
        reason === 'lost'
            ? vi
                ? 'Mất kết nối đồ họa 3D (WebGL 2.0)'
                : 'The 3D view lost its WebGL 2.0 graphics context'
            : vi
              ? 'Không hiển thị được phòng thí nghiệm 3D: thiếu WebGL 2.0'
              : 'The 3D laboratory needs WebGL 2.0, which is not available';
    const body =
        reason === 'lost'
            ? vi
                ? 'Card đồ họa đã ngừng phản hồi. Tải lại trang để tiếp tục; các lượt đo đã xác nhận vẫn được giữ trong phiên này.'
                : 'The graphics hardware stopped responding. Reload the page to continue; confirmed readings stay in this browser session.'
            : vi
              ? 'Trình duyệt hoặc máy tính này không cung cấp WebGL 2.0 có tăng tốc phần cứng. Hãy bật “Tăng tốc phần cứng / Use graphics acceleration” trong cài đặt trình duyệt, cập nhật driver card đồ họa, hoặc dùng Chrome/Edge 120+, Firefox 128+, Safari 17+.'
              : 'This browser or computer does not provide hardware-accelerated WebGL 2.0. Turn on “Use graphics acceleration when available” in the browser settings, update the graphics driver, or use Chrome/Edge 120+, Firefox 128+ or Safari 17+.';
    return (
        <div className="webgl-unavailable" role="alert" data-reason={reason}>
            <MonitorX size={28} aria-hidden="true" />
            <strong>{title}</strong>
            <p>{body}</p>
            <p className="webgl-unavailable-note">
                {vi
                    ? 'Hướng dẫn từng bước và các nút điều khiển bên cạnh vẫn sử dụng được.'
                    : 'The step instructions and the controls beside the bench still work.'}
            </p>
            {reason === 'lost' && (
                <button
                    className="button primary small-button"
                    onClick={() => window.location.reload()}
                >
                    {vi ? 'Tải lại trang' : 'Reload page'}
                </button>
            )}
        </div>
    );
}

class CanvasErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
    state = { failed: false };

    static getDerivedStateFromError() {
        return { failed: true };
    }

    render() {
        return this.state.failed ? <WebGLUnavailable reason="failed" /> : this.props.children;
    }
}

/**
 * Drop-in replacement for R3F's <Canvas>: shows WebGLUnavailable when WebGL 2.0
 * is missing, when the renderer cannot be created, or when the context is lost.
 */
export default function GuardedCanvas({ onCreated, ...props }: CanvasProps) {
    const [supported] = useState(hasWebGL2);
    const [lost, setLost] = useState(false);
    if (!supported) return <WebGLUnavailable reason="unsupported" />;
    if (lost) return <WebGLUnavailable reason="lost" />;
    return (
        <CanvasErrorBoundary>
            <Canvas
                {...props}
                onCreated={(state) => {
                    state.gl.domElement.addEventListener('webglcontextlost', (event) => {
                        event.preventDefault();
                        setLost(true);
                    });
                    onCreated?.(state);
                }}
            />
        </CanvasErrorBoundary>
    );
}
