import { Metadata } from 'next';
import { personalInfo } from '@/lib/data';

export const metadata: Metadata = {
    title: 'Contacto',
    description: `Ponte en contacto con ${personalInfo.name} a través de su correo o redes sociales.`,
};

export default function ContactPage() {
    return (
        <div className="container mx-auto px-4 py-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-8 text-center">
                Contáctame
            </h1>
            <p className="text-xl text-gray-700 max-w-2xl mx-auto mb-10 text-center">
                Estaré encantado de recibir tu mensaje, ya sea para una oportunidad laboral,
                una colaboración en un proyecto o simplemente para saludar.
            </p>

            <div className="flex flex-col md:flex-row justify-center gap-6 max-w-xl mx-auto">
                <a
                    href={`mailto:${personalInfo.email}`}
                    className="bg-blue-600 text-white text-center px-6 py-4 rounded-lg shadow-lg hover:bg-blue-700 transition flex-1"
                >
                    Enviar Correo ({personalInfo.email})
                </a>
                <a
                    href={personalInfo.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-gray-800 text-white text-center px-6 py-4 rounded-lg shadow-lg hover:bg-gray-900 transition flex-1"
                >
                    LinkedIn
                </a>
            </div>
        </div>
    );
}