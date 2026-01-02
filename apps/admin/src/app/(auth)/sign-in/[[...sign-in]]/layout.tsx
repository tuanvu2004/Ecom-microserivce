export default function Layout({ children }: { children: React.ReactNode }) {
    return (
        <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden">
            <video
                autoPlay
                muted
                loop
                playsInline
                className="absolute inset-0 w-full h-full object-cover z-0"
            >
                <source src="/signinvid/vidsignin.mp4" type="video/mp4" />
            </video>

            <div className="absolute inset-0 bg-black/50 z-10" />

            <div className="relative z-20 w-full flex justify-center items-center px-4">
                {children}
            </div>

            <style dangerouslySetInnerHTML={{
                __html: `
        body { 
          background: black !important; 
        }
        .cl-card, .cl-rootBox, .cl-main {
          background-color: transparent !important;
          background-image: none !important;
          box-shadow: none !important;
        }
        .cl-footer {
          background: transparent !important;
          border-top: 1px solid rgba(255,255,255,0.1) !important;
        }
      `}} />
        </div>
    );
}