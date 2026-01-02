import { SignUp } from "@clerk/nextjs"; 
import { dark } from "@clerk/themes";

export default function Page() {
  return (
    <SignUp
      appearance={{
        baseTheme: dark,
        elements: {
          card: "!bg-white/10 !backdrop-blur-xl !border !border-white/20 !shadow-2xl",
          formButtonPrimary: "!bg-white !text-black hover:!bg-gray-200",
          socialButtonsBlockButton: "!bg-white/5 !border-white/10 hover:!bg-white/20",
          "internal-15fndid": "hidden", 
        },
      }}
    />
  );
}