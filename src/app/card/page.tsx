'use client';
import { Instagram, Linkedin, Mail, FileText, House, UserPlus } from "lucide-react";
import { useState } from "react";
import Image from "next/image";
import { QRCodeSVG } from "qrcode.react";

export default function Card() {

  const [showQRCode, setShowQRCode] = useState(false);

  const toggleQRCode = () => {
    setShowQRCode(!showQRCode);
  };

    const downloadVCard = async () => {
        const response = await fetch("/img/Card.jpg");
        if (!response.ok) throw new Error("Unable to load contact photo");

        const bytes = new Uint8Array(await response.arrayBuffer());
        let binary = "";
        for (let offset = 0; offset < bytes.length; offset += 0x8000) {
            binary += String.fromCharCode(...bytes.subarray(offset, offset + 0x8000));
        }
        const photoBase64 = btoa(binary);
        const vCard = [
            "BEGIN:VCARD",
            "VERSION:3.0",
            "FN:Benny Hernandez",
            "TITLE:Event Technician",
            "EMAIL:benny@bennyh.io",
            "TEL:+19164741334",
            "URL:https://www.bennyh.io",
            `PHOTO;ENCODING=BASE64;TYPE=JPEG:${photoBase64}`,
            "END:VCARD",
        ].join("\n");

        const file = new Blob([vCard], { type: "text/vcard;charset=utf-8" });
        const url = URL.createObjectURL(file);
        const link = document.createElement("a");
        link.href = url;
        link.download = "Benny-Hernandez.vcf";
        link.click();
        window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    };

    return (
    <div className="flex flex-col min-h-screen overflow-clip">
        <main className="flex-1">
            <div className="flex flex-col items-center justify-center gap-5 p-10">
                <div className="relative w-60 h-60 aspect-square rounded-xl overflow-hidden border-black/50 border-10 flex justify-center items-center" onClick={() => toggleQRCode()}>
                    <Image src="/img/Card.jpg" alt="Benny Hernandez" fill />
                    <QRCodeSVG value="https://www.bennyh.io/card" className={`w-full h-full p-4 z-999 transition-all duration-300 ${showQRCode ? "opacity-50" : "opacity-0"}`} />
                </div>
                <div className="text-center">
                    <h1 className="font-title text-white text-4xl">BENNY HERNANDEZ</h1>
                    <h2 className="font-title text-white text-xl">EVENT TECHNICIAN</h2>
                </div>


                <LinkCard label="ADD CONTACT" href="#" onClick={(event) => { event.preventDefault(); downloadVCard(); }} className="md:hidden" >
                    <UserPlus size={50} />
                </LinkCard>
                <LinkCard label="RESUME" href="https://www.bennyh.io/resume" >
                    <FileText size={50} />
                </LinkCard>
                <LinkCard label="INSTAGRAM" href="https://www.instagram.com/bennyy.hernandez" >
                    <Instagram size={50} />
                </LinkCard>
                <LinkCard label="EMAIL" href="mailto:benny@bennyh.io" >
                    <Mail size={50} />
                </LinkCard>
                <LinkCard label="LINKEDIN" href="https://www.linkedin.com/in/benny-h" >
                    <Linkedin size={50} />
                </LinkCard>
                <LinkCard label="HOME PAGE" href="https://www.bennyh.io" >
                    <House size={50} />
                </LinkCard>
            </div>
        </main>
    </div>
    );
}

function LinkCard(props: { label: string; children: React.ReactNode; href: string; className?: string; onClick?: (event: React.MouseEvent<HTMLAnchorElement>) => void }) {
    return (
        <a href={props.href} onClick={props.onClick} target={props.onClick ? undefined : "_blank"} rel={props.onClick ? undefined : "noopener noreferrer"} className={`w-fit h-fit cursor-pointer ${props.className}`}>
            <div className="bg-black/50 w-80 h-18 flex items-center rounded-xl p-4 gap-5">
                {props.children}
                <h2 className="font-title text-white text-3xl w-full">{props.label}</h2>
            </div>
        </a>
    );
}