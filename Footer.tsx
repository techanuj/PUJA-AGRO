
import React from 'react';
import { MapPin, Phone, Mail, Tractor } from 'lucide-react';
import { CONTACT_INFO } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#212121] text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Tractor className="h-8 w-8 text-[#D32F2F]" />
              <span className="text-xl font-bold">PUJA AGRO</span>
            </div>
            <p className="text-gray-400 leading-relaxed">
              Leading manufacturers of advanced poultry equipment, serving the heart of India with quality and integrity since 2022.
            </p>
          </div>

          {/* Head Office - Indore */}
          <div>
            <h3 className="text-[#D32F2F] font-bold text-lg mb-4 uppercase tracking-wider">Head Office (MP)</h3>
            <ul className="space-y-3 text-gray-400">
              <li className="flex items-start space-x-2">
                <MapPin className="h-5 w-5 text-[#D32F2F] flex-shrink-0 mt-1" />
                <span>{CONTACT_INFO.headOffice.address}</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="h-5 w-5 text-[#D32F2F]" />
                <span>{CONTACT_INFO.headOffice.phone}</span>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="h-5 w-5 text-[#D32F2F]" />
                <span>{CONTACT_INFO.headOffice.email}</span>
              </li>
            </ul>
          </div>

          {/* Branch Office - Bihar */}
          <div>
            <h3 className="text-[#D32F2F] font-bold text-lg mb-4 uppercase tracking-wider">Branch Office (Bihar)</h3>
            <ul className="space-y-3 text-gray-400">
              <li className="flex items-start space-x-2">
                <MapPin className="h-5 w-5 text-[#D32F2F] flex-shrink-0 mt-1" />
                <span>{CONTACT_INFO.branchOffice.address}</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="h-5 w-5 text-[#D32F2F]" />
                <span>{CONTACT_INFO.branchOffice.phone}</span>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="h-5 w-5 text-[#D32F2F]" />
                <span>{CONTACT_INFO.branchOffice.email}</span>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-[#D32F2F] font-bold text-lg mb-4 uppercase tracking-wider">Useful Links</h3>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#/products" className="hover:text-white transition-colors">Product Catalog</a></li>
              <li><a href="#/services" className="hover:text-white transition-colors">Installation Services</a></li>
              <li><a href="#/gallery" className="hover:text-white transition-colors">Our Projects</a></li>
              <li><a href="#/contact" className="hover:text-white transition-colors">Become a Dealer</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-gray-500 text-sm">
          <p>© {new Date().getFullYear()} Puja Agro Equipment Pvt. Ltd. All Rights Reserved. Serving Madhya Pradesh & Bihar.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
