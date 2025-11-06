import { useState, useEffect, useRef } from "react";
import { Search, X } from "lucide-react";
import { Input } from "./ui/input";
import { searchData, SearchItem } from "@/data/searchData";
import { useNavigate } from "react-router-dom";

const SearchBar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [results, setResults] = useState<SearchItem[]>([]);
  const searchRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  // Handle search
  useEffect(() => {
    if (searchTerm.trim() === "") {
      setResults([]);
      return;
    }

    const filtered = searchData.filter(
      (item) =>
        item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.category.toLowerCase().includes(searchTerm.toLowerCase())
    );

    setResults(filtered.slice(0, 8)); // Limit to 8 results
  }, [searchTerm]);

  // Close search when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleResultClick = (url: string) => {
    navigate(url);
    setIsOpen(false);
    setSearchTerm("");
    setResults([]);
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "monument":
        return "bg-primary/10 text-primary";
      case "culture":
        return "bg-secondary/10 text-secondary";
      case "festival":
        return "bg-accent/10 text-accent";
      case "page":
        return "bg-muted text-muted-foreground";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  return (
    <div ref={searchRef} className="relative">
      {/* Search Button/Input */}
      {!isOpen ? (
        <button
          onClick={() => setIsOpen(true)}
          className="p-2 hover:bg-muted rounded-md transition-colors"
          aria-label="Open search"
        >
          <Search size={20} />
        </button>
      ) : (
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
          <Input
            type="text"
            placeholder="Search monuments, culture, festivals..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 pr-10 w-64 md:w-80"
            autoFocus
          />
          <button
            onClick={() => {
              setIsOpen(false);
              setSearchTerm("");
              setResults([]);
            }}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            aria-label="Close search"
          >
            <X size={18} />
          </button>
        </div>
      )}

      {/* Search Results Dropdown */}
      {isOpen && results.length > 0 && (
        <div className="absolute top-full mt-2 right-0 w-96 bg-card border border-border rounded-lg shadow-lg max-h-[500px] overflow-y-auto z-50 animate-fade-in">
          <div className="p-2">
            {results.map((result, index) => (
              <button
                key={index}
                onClick={() => handleResultClick(result.url)}
                className="w-full text-left p-3 rounded-md hover:bg-muted transition-colors group"
              >
                <div className="flex gap-3">
                  {result.image && (
                    <img
                      src={result.image}
                      alt={result.title}
                      className="w-16 h-16 object-cover rounded"
                    />
                  )}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-semibold group-hover:text-primary transition-colors truncate">
                        {result.title}
                      </h4>
                      <span
                        className={`text-xs px-2 py-0.5 rounded-full capitalize ${getCategoryColor(
                          result.category
                        )}`}
                      >
                        {result.category}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {result.description}
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* No Results */}
      {isOpen && searchTerm && results.length === 0 && (
        <div className="absolute top-full mt-2 right-0 w-96 bg-card border border-border rounded-lg shadow-lg p-6 z-50 animate-fade-in">
          <p className="text-center text-muted-foreground">
            No results found for "{searchTerm}"
          </p>
        </div>
      )}
    </div>
  );
};

export default SearchBar;
