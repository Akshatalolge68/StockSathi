import { Search, Filter, Plus, Download, MoreVertical, Upload, X, CheckCircle } from "lucide-react";
import { useState, useEffect } from "react";

const inventoryData = [
  { id: "PRD-001", name: "Wireless Headphones", category: "Electronics", region: "North", stock: 45, price: "₹99.99", status: "healthy", demand: 8.5 },
  { id: "PRD-002", name: "Smart Watch Pro", category: "Electronics", region: "East", stock: 12, price: "₹299.99", status: "low", demand: 9.2 },
  { id: "PRD-003", name: "Laptop Stand", category: "Accessories", region: "West", stock: 156, price: "₹49.99", status: "overstock", demand: 5.3 },
  { id: "PRD-004", name: "USB-C Cable", category: "Electronics", region: "South", stock: 234, price: "₹19.99", status: "healthy", demand: 7.8 },
  { id: "PRD-005", name: "Phone Case", category: "Accessories", region: "North", stock: 8, price: "₹24.99", status: "understock", demand: 8.9 },
  { id: "PRD-006", name: "Bluetooth Speaker", category: "Electronics", region: "East", stock: 67, price: "₹79.99", status: "healthy", demand: 7.5 },
  { id: "PRD-007", name: "Power Bank", category: "Electronics", region: "West", stock: 15, price: "₹39.99", status: "low", demand: 8.3 },
  { id: "PRD-008", name: "Screen Protector", category: "Accessories", region: "South", stock: 342, price: "₹12.99", status: "overstock", demand: 6.1 },
  { id: "PRD-009", name: "Wireless Mouse", category: "Electronics", region: "North", stock: 89, price: "₹34.99", status: "healthy", demand: 7.9 },
  { id: "PRD-010", name: "Keyboard", category: "Electronics", region: "East", stock: 54, price: "₹69.99", status: "healthy", demand: 7.2 },
];

const sampleData = [
  { id: "PRD-001", name: "Wireless Headphones", category: "Electronics", stock: 45, price: 99.99 },
  { id: "PRD-002", name: "Smart Watch Pro", category: "Electronics", stock: 12, price: 299.99 },
];

export default function Inventory() {
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [uploadStep, setUploadStep] = useState<"upload" | "preview" | "success">("upload");
  const [liveData, setLiveData] = useState<any[]>(inventoryData);

  // New States for Filtering Hookup
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Categories");
  const [selectedRegion, setSelectedRegion] = useState("All Regions");

  useEffect(() => {
    const API_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";
    fetch(`${API_URL}/api/inventory`)
      .then(res => res.json())
      .then(data => {
         if (data && data.data && data.data.length > 0) {
             setLiveData(data.data.map((item: any) => ({
                 id: item.product_id || "UNK",
                 name: item.product_id || "Product", // Since our CSV doesn't have an explicit text name column, using Product ID
                 category: item.category,
                 region: item.region,
                 stock: item.inventory_level,
                 price: `₹${item.price}`,
                 status: item.inventory_level < 20 ? "understock" : item.inventory_level < 50 ? "low" : item.inventory_level > 300 ? "overstock" : "healthy",
                 demand: item.demand_forecast ? (item.demand_forecast / 10).toFixed(1) : 0
             })));
         }
      })
      .catch(console.error);
  }, []);

  const handleUpload = () => {
    setUploadStep("preview");
  };

  const handleImport = () => {
    setUploadStep("success");
    setTimeout(() => {
      setShowUploadModal(false);
      setUploadStep("upload");
    }, 2000);
  };

  // Run filters on the data
  const filteredData = liveData.filter(item => {
    const matchesSearch = item.id.toLowerCase().includes(searchQuery.toLowerCase()) || item.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "All Categories" || item.category === selectedCategory;
    const matchesRegion = selectedRegion === "All Regions" || item.region === selectedRegion;
    return matchesSearch && matchesCategory && matchesRegion;
  });

  // Calculate dynamic stats
  const lowStockCount = filteredData.filter(i => i.status === "low").length;
  const overstockCount = filteredData.filter(i => i.status === "overstock").length;

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1>Inventory Management</h1>
          <p className="text-gray-400">Manage and track your product inventory</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-gradient-to-r from-[#5B8CFF] to-[#8B5CF6] rounded-xl hover:shadow-[0_0_30px_rgba(91,140,255,0.5)] transition-all flex items-center gap-2">
            <Plus className="w-4 h-4" />
            Add Product
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-[#141418] border border-white/10 rounded-3xl p-6">
          <p className="text-gray-400 text-sm mb-1">Total SKUs</p>
          <p className="text-3xl">73,102</p>
        </div>
        <div className="bg-[#141418] border border-white/10 rounded-3xl p-6">
          <p className="text-gray-400 text-sm mb-1">TableView Low Stock</p>
          <p className="text-3xl text-[#FF9B54]">{lowStockCount}</p>
        </div>
        <div className="bg-[#141418] border border-white/10 rounded-3xl p-6">
          <p className="text-gray-400 text-sm mb-1">TableView Overstock</p>
          <p className="text-3xl text-[#8B5CF6]">{overstockCount}</p>
        </div>
        <div className="bg-[#141418] border border-white/10 rounded-3xl p-6">
          <p className="text-gray-400 text-sm mb-1">Total Value</p>
          <p className="text-3xl">₹2.4M</p>
        </div>
      </div>

      <div className="bg-[#141418] border border-white/10 rounded-3xl p-6">
        <div className="flex flex-wrap items-center gap-4 mb-6">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#1A1A22] border border-white/10 rounded-xl pl-10 pr-4 py-2 outline-none focus:border-[#5B8CFF] transition-colors"
            />
          </div>
          <select 
            value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)}
            className="bg-[#1A1A22] border border-white/10 rounded-xl px-4 py-2 outline-none focus:border-[#5B8CFF] transition-colors"
          >
            <option>All Categories</option>
            <option>Groceries</option>
            <option>Toys</option>
            <option>Electronics</option>
            <option>Furniture</option>
            <option>Clothing</option>
          </select>
          <select 
            value={selectedRegion} onChange={(e) => setSelectedRegion(e.target.value)}
            className="bg-[#1A1A22] border border-white/10 rounded-xl px-4 py-2 outline-none focus:border-[#5B8CFF] transition-colors"
          >
            <option>All Regions</option>
            <option>North</option>
            <option>South</option>
            <option>East</option>
            <option>West</option>
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/10">
                <th className="text-left py-3 px-4 text-sm text-gray-400">Product ID</th>
                <th className="text-left py-3 px-4 text-sm text-gray-400">Product Name</th>
                <th className="text-left py-3 px-4 text-sm text-gray-400">Category</th>
                <th className="text-left py-3 px-4 text-sm text-gray-400">Region</th>
                <th className="text-left py-3 px-4 text-sm text-gray-400">Stock Qty</th>
                <th className="text-left py-3 px-4 text-sm text-gray-400">Price</th>
                <th className="text-left py-3 px-4 text-sm text-gray-400">Status</th>
                <th className="text-left py-3 px-4 text-sm text-gray-400">Demand</th>
                <th className="text-left py-3 px-4 text-sm text-gray-400">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredData.map((item, index) => (
                <tr key={index} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                  <td className="py-4 px-4 text-sm text-gray-400">{item.id}</td>
                  <td className="py-4 px-4">{item.name}</td>
                  <td className="py-4 px-4 text-sm text-gray-400">{item.category}</td>
                  <td className="py-4 px-4 text-sm text-gray-400">{item.region}</td>
                  <td className="py-4 px-4">{item.stock}</td>
                  <td className="py-4 px-4">{item.price}</td>
                  <td className="py-4 px-4">
                    <span className={`px-3 py-1 rounded-full text-xs ${
                      item.status === "understock" ? "bg-[#EF4444]/20 text-[#EF4444]" :  
                      item.status === "low" ? "bg-[#FF9B54]/20 text-[#FF9B54]" :
                      item.status === "healthy" ? "bg-[#34D399]/20 text-[#34D399]" :
                      "bg-[#8B5CF6]/20 text-[#8B5CF6]"
                    }`}>
                      {item.status === "understock" ? "Understock" :
                       item.status === "low" ? "Low Stock" :
                       item.status === "healthy" ? "Healthy" : "Overstock"}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-2 bg-[#1A1A22] rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-[#5B8CFF] to-[#8B5CF6]"
                          style={{ width: `${Math.min(Number(item.demand) * 10, 100)}%` }}
                        ></div>
                      </div>
                      <span className="text-sm">{item.demand}</span>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <button className="p-2 hover:bg-white/10 rounded-lg transition-colors">
                      <MoreVertical className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showUploadModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-6">
          <div className="bg-[#141418] border border-white/10 rounded-3xl p-6 max-w-2xl w-full">
            <div className="flex items-center justify-between mb-6">
              <h3>Upload Inventory Data</h3>
              <button
                onClick={() => {
                  setShowUploadModal(false);
                  setUploadStep("upload");
                }}
                className="p-2 hover:bg-white/10 rounded-xl transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {uploadStep === "upload" && (
              <div>
                <div className="border-2 border-dashed border-white/10 rounded-2xl p-12 text-center hover:border-[#5B8CFF]/50 transition-colors cursor-pointer">
                  <div className="w-16 h-16 bg-[#5B8CFF]/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <Upload className="w-8 h-8 text-[#5B8CFF]" />
                  </div>
                  <p className="mb-2">Drop your CSV file here</p>
                  <p className="text-sm text-gray-400 mb-4">or click to browse</p>
                  <button
                    onClick={handleUpload}
                    className="px-6 py-2 bg-gradient-to-r from-[#5B8CFF] to-[#8B5CF6] rounded-xl hover:shadow-[0_0_30px_rgba(91,140,255,0.5)] transition-all"
                  >
                    Select File
                  </button>
                </div>
              </div>
            )}

            {uploadStep === "preview" && (
              <div>
                <div className="bg-[#1A1A22] rounded-xl p-4 mb-4">
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="w-5 h-5 text-[#34D399]" />
                    <span className="text-sm">Data validated successfully</span>
                  </div>
                  <p className="text-sm text-gray-400">{sampleData.length} rows ready to import</p>
                </div>

                <div className="overflow-x-auto mb-4">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-white/10">
                        <th className="text-left py-2 px-3 text-sm text-gray-400">ID</th>
                        <th className="text-left py-2 px-3 text-sm text-gray-400">Name</th>
                        <th className="text-left py-2 px-3 text-sm text-gray-400">Category</th>
                        <th className="text-left py-2 px-3 text-sm text-gray-400">Stock</th>
                        <th className="text-left py-2 px-3 text-sm text-gray-400">Price</th>
                      </tr>
                    </thead>
                    <tbody>
                      {sampleData.map((row, index) => (
                        <tr key={index} className="border-b border-white/5">
                          <td className="py-3 px-3 text-sm text-gray-400">{row.id}</td>
                          <td className="py-3 px-3 text-sm">{row.name}</td>
                          <td className="py-3 px-3 text-sm text-gray-400">{row.category}</td>
                          <td className="py-3 px-3 text-sm">{row.stock}</td>
                          <td className="py-3 px-3 text-sm">₹{row.price}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="flex justify-end gap-3">
                  <button
                    onClick={() => setUploadStep("upload")}
                    className="px-6 py-2 bg-[#1A1A22] border border-white/10 rounded-xl hover:border-white/20 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleImport}
                    className="px-6 py-2 bg-gradient-to-r from-[#5B8CFF] to-[#8B5CF6] rounded-xl hover:shadow-[0_0_30px_rgba(91,140,255,0.5)] transition-all"
                  >
                    Import Dataset
                  </button>
                </div>
              </div>
            )}

            {uploadStep === "success" && (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-[#34D399]/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-8 h-8 text-[#34D399]" />
                </div>
                <h3 className="mb-2">Import Successful!</h3>
                <p className="text-gray-400">{sampleData.length} products imported to inventory</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
