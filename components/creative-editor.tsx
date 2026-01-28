'use client';

import { useEffect, useRef, useState } from 'react';

interface CreativeEditorProps {
  productName?: string;
  onSave?: (designUrl: string) => void;
  onClose?: () => void;
}

export default function CreativeEditorSDK({ productName, onSave, onClose }: CreativeEditorProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const cesdkRef = useRef<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;

    const initEditor = async () => {
      if (!containerRef.current) return;

      try {
        // Dynamically import the SDK
        const CreativeEditorSDK = (await import('@cesdk/cesdk-js')).default;

        if (!mounted) return;

        const config = {
          license: 'HPQ3SfpQ8KrBII-WlJvd7CJOUW-2OB4asWfn_XGaIQW_WAjKBrZvT43r3zIvgiDf',
          userId: 'novacores-user',
          // Remove baseURL to use the default CDN path
          ui: {
            elements: {
              view: 'default' as const,
              panels: {
                settings: true,
              },
              navigation: {
                action: {
                  save: true,
                  export: true,
                  download: true,
                },
              },
            },
          },
          callbacks: {
            onSave: async (scene: string) => {
              // Export the design as image
              if (cesdkRef.current) {
                try {
                  const blob = await cesdkRef.current.block.export(
                    cesdkRef.current.engine.scene.get(),
                    'image/png'
                  );
                  const url = URL.createObjectURL(blob);
                  onSave?.(url);
                } catch (e) {
                  console.log('Save callback:', scene);
                  onSave?.(scene);
                }
              }
            },
          },
        };

        const cesdk = await CreativeEditorSDK.create(containerRef.current, config);
        cesdkRef.current = cesdk;

        // Initialize with default assets
        await Promise.all([
          cesdk.addDefaultAssetSources(),
          cesdk.addDemoAssetSources({
            sceneMode: 'Design',
            withUploadAssetSources: true,
          }),
        ]);

        // Create a new design scene
        await cesdk.createDesignScene();

        if (mounted) {
          setIsLoading(false);
        }
      } catch (err) {
        console.error('Failed to initialize Creative Editor:', err);
        if (mounted) {
          setError('Não foi possível carregar o editor. Por favor, tente novamente.');
          setIsLoading(false);
        }
      }
    };

    initEditor();

    return () => {
      mounted = false;
      if (cesdkRef.current) {
        cesdkRef.current.dispose();
        cesdkRef.current = null;
      }
    };
  }, [onSave]);

  const handleExport = async () => {
    if (!cesdkRef.current) return;

    try {
      const engine = cesdkRef.current.engine;
      const scene = engine.scene.get();
      
      if (scene) {
        const blob = await engine.block.export(scene, 'image/png');
        const url = URL.createObjectURL(blob);
        onSave?.(url);
      }
    } catch (err) {
      console.error('Export failed:', err);
    }
  };

  return (
    <div className="relative w-full h-full bg-white rounded-xl overflow-hidden shadow-2xl">
      {/* Header */}
      <div className="absolute top-0 left-0 right-0 z-10 bg-white/95 backdrop-blur-sm border-b border-gray-200 px-6 py-2 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Editor de Personalização</h3>
          {productName && (
            <p className="text-sm text-gray-500">Personalizando: {productName}</p>
          )}
        </div>
        
      </div>

      {/* Loading State */}
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-white z-20">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-violet-200 border-t-violet-600 rounded-full animate-spin mx-auto mb-4" />
            <p className="text-gray-600 font-medium">Carregando editor...</p>
            <p className="text-sm text-gray-400 mt-1">Preparando ferramentas de personalização</p>
          </div>
        </div>
      )}

      {/* Error State */}
      {error && (
        <div className="absolute inset-0 flex items-center justify-center bg-white z-20">
          <div className="text-center max-w-md px-6">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <p className="text-gray-900 font-semibold mb-2">Erro ao carregar editor</p>
            <p className="text-gray-600 text-sm mb-4">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="px-4 py-2 bg-violet-600 text-white rounded-lg font-medium hover:bg-violet-700 transition-colors"
            >
              Tentar novamente
            </button>
          </div>
        </div>
      )}

      {/* Editor Container */}
      <div 
        ref={containerRef} 
        className="w-full h-full pt-16"
        style={{ minHeight: '600px' }}
      />
    </div>
  );
}
