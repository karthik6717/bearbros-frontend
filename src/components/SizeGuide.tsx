import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Ruler } from "lucide-react";

const SizeGuide = () => {
  const regularSizes = [
    { size: "XS", chest: "32-34", length: "26", shoulder: "16" },
    { size: "S", chest: "36-38", length: "27", shoulder: "17" },
    { size: "M", chest: "40-42", length: "28", shoulder: "18" },
    { size: "L", chest: "44-46", length: "29", shoulder: "19" },
    { size: "XL", chest: "48-50", length: "30", shoulder: "20" },
    { size: "2XL", chest: "52-54", length: "31", shoulder: "21" },
    { size: "3XL", chest: "56-58", length: "32", shoulder: "22" },
  ];

  const oversizedSizes = [
    { size: "XS", chest: "38-40", length: "28", shoulder: "18" },
    { size: "S", chest: "42-44", length: "29", shoulder: "19" },
    { size: "M", chest: "46-48", length: "30", shoulder: "20" },
    { size: "L", chest: "50-52", length: "31", shoulder: "21" },
    { size: "XL", chest: "54-56", length: "32", shoulder: "22" },
    { size: "2XL", chest: "58-60", length: "33", shoulder: "23" },
    { size: "3XL", chest: "62-64", length: "34", shoulder: "24" },
  ];

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="ghost" size="sm" className="text-primary hover:text-primary-dark">
          <Ruler className="h-4 w-4 mr-2" />
          Size Guide
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Size Guide</DialogTitle>
          <DialogDescription>
            Find your perfect fit with our detailed size charts. All measurements are in inches.
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-6">
          {/* Regular Fit */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Regular Fit</h3>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse border border-border">
                <thead>
                  <tr className="bg-muted">
                    <th className="border border-border p-3 text-left">Size</th>
                    <th className="border border-border p-3 text-left">Chest</th>
                    <th className="border border-border p-3 text-left">Length</th>
                    <th className="border border-border p-3 text-left">Shoulder</th>
                  </tr>
                </thead>
                <tbody>
                  {regularSizes.map((size) => (
                    <tr key={size.size}>
                      <td className="border border-border p-3 font-semibold">{size.size}</td>
                      <td className="border border-border p-3">{size.chest}"</td>
                      <td className="border border-border p-3">{size.length}"</td>
                      <td className="border border-border p-3">{size.shoulder}"</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Oversized Fit */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Oversized Fit</h3>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse border border-border">
                <thead>
                  <tr className="bg-muted">
                    <th className="border border-border p-3 text-left">Size</th>
                    <th className="border border-border p-3 text-left">Chest</th>
                    <th className="border border-border p-3 text-left">Length</th>
                    <th className="border border-border p-3 text-left">Shoulder</th>
                  </tr>
                </thead>
                <tbody>
                  {oversizedSizes.map((size) => (
                    <tr key={size.size}>
                      <td className="border border-border p-3 font-semibold">{size.size}</td>
                      <td className="border border-border p-3">{size.chest}"</td>
                      <td className="border border-border p-3">{size.length}"</td>
                      <td className="border border-border p-3">{size.shoulder}"</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* How to Measure */}
          <div className="bg-muted p-4 rounded-lg">
            <h4 className="font-semibold mb-3">How to Measure:</h4>
            <div className="space-y-2 text-sm">
              <p><strong>Chest:</strong> Measure around the fullest part of your chest, under your arms</p>
              <p><strong>Length:</strong> Measure from the shoulder seam to the bottom hem</p>
              <p><strong>Shoulder:</strong> Measure from one shoulder point to the other across the back</p>
            </div>
          </div>

          {/* Fit Comparison */}
          <div className="bg-primary/10 p-4 rounded-lg">
            <h4 className="font-semibold mb-3">Fit Comparison:</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div>
                <h5 className="font-semibold text-primary">Regular Fit</h5>
                <p>Classic tailored fit that follows your body shape. Perfect for a clean, timeless look.</p>
              </div>
              <div>
                <h5 className="font-semibold text-primary">Oversized Fit</h5>
                <p>Relaxed, boxy fit with extra room. Modern streetwear style for comfortable wear.</p>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default SizeGuide;