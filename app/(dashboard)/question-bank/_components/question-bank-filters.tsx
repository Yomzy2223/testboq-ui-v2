import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";

export function QuestionBankFilters() {
  return (
    <div className="flex flex-col sm:flex-row gap-4">
      {/* Search */}
      <div className="flex-1 relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input placeholder="Search questions..." className="pl-10" />
      </div>

      {/* Type Filter */}
      <Select className="w-full sm:w-48">
        <option value="all">All Types</option>
        <option value="mcq">Multiple Choice</option>
        <option value="multiple-select">Multiple Select</option>
        <option value="true-false">True/False</option>
        <option value="short-answer">Short Answer</option>
        <option value="essay">Essay</option>
        <option value="matching">Matching</option>
        <option value="file-upload">File Upload</option>
      </Select>

      {/* Difficulty Filter */}
      <Select className="w-full sm:w-40">
        <option value="all">All Difficulty</option>
        <option value="easy">Easy</option>
        <option value="medium">Medium</option>
        <option value="hard">Hard</option>
      </Select>

      {/* Category Filter */}
      <Select className="w-full sm:w-48">
        <option value="all">All Categories</option>
        <option value="programming">Programming</option>
        <option value="science">Science</option>
        <option value="geography">Geography</option>
        <option value="technology">Technology</option>
      </Select>
    </div>
  );
}
