import  { jsPDF } from 'jspdf';
import { imagetoBaseURL } from './imagetoBaseURL';

export const downloadPDF = async (username , analysis) => {
    if(!username || !analysis) return null;

    const doc = new jsPDF();

    doc.setFontSize(16);
    doc.text("GitHub User Analysis Report", 20, 20);

    if(username.avatar_url){
        const image = await imagetoBaseURL(username.avatar_url);
        doc.addImage(image, 'JPEG', 150, 10, 40, 40);

    }

    doc.setFontSize(14);
    doc.text(`Username: ${username.login}`, 20, 40);
    doc.text(`Full Name: ${username.name || 'N/A'}`, 20,50);
    doc.text(`Followers: ${username.followers}`, 20, 60);
    doc.text(`Following: ${username.following}`, 20, 70);

    doc.setFontSize(16);
    doc.text("Analysis Summary", 20, 90);

    doc.setFontSize(14);
    doc.text(`Total Stars: ${analysis.totalStars}`, 20, 110);
    doc.text(`Total Forks: ${analysis.totalForks}`, 20, 120);
    doc.text(`Total Languages Used: ${Object.keys(analysis.totalLanguages).length}`, 20, 130);
    doc.text(`Active Repositories (last 6 months): ${analysis.activeRepos.length}`, 20, 140);
    doc.text(`Overall Score: ${analysis.score}`, 20, 150);
    doc.text(`Level: ${analysis.level}`, 20, 160);

    doc.text("Created at GitHub Analyzer", 20, 180);
    doc.text("Created at " + new Date().toLocaleString(), 20, 190);
    
    doc.save(`${username.login}_GitHub_Analysis_Report.pdf`);

}