/**
 * Custom Document Editor
 * Allows users to add and manage custom documentation
 */

"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@components/ui/card";
import { Button } from "@components/ui/button";
import { Input } from "@components/ui/input";
import { Label } from "@components/ui/label";
import { Textarea } from "@components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@components/ui/dialog";
import { Badge } from "@components/ui/badge";
import { Plus, Edit, Trash2, FileText } from "lucide-react";
import type { CodebaseDocument, DocumentType } from "../_types";

type CustomDocumentEditorProps = {
  documents: CodebaseDocument[];
  knowledgeBaseId: number;
  onCreateDocument: (data: {
    knowledge_base: number;
    title: string;
    content: string;
    document_type: DocumentType;
    tags: string[];
  }) => void;
  onUpdateDocument?: (id: number, data: {
    title?: string;
    content?: string;
    document_type?: DocumentType;
    tags?: string[];
  }) => void;
  onDeleteDocument?: (id: number) => void;
  isCreating?: boolean;
};

export function CustomDocumentEditor({
  documents,
  knowledgeBaseId,
  onCreateDocument,
  onUpdateDocument,
  onDeleteDocument,
  isCreating,
}: CustomDocumentEditorProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingDoc, setEditingDoc] = useState<CodebaseDocument | null>(null);
  const [formData, setFormData] = useState({
    title: "",
    content: "",
    document_type: "note" as DocumentType,
    tags: "",
  });

  const handleSubmit = () => {
    const tags = formData.tags.split(",").map((t) => t.trim()).filter(Boolean);

    if (editingDoc && onUpdateDocument) {
      onUpdateDocument(editingDoc.id, {
        title: formData.title,
        content: formData.content,
        document_type: formData.document_type,
        tags,
      });
    } else {
      onCreateDocument({
        knowledge_base: knowledgeBaseId,
        title: formData.title,
        content: formData.content,
        document_type: formData.document_type,
        tags,
      });
    }

    // Reset form
    setFormData({ title: "", content: "", document_type: "note", tags: "" });
    setEditingDoc(null);
    setIsDialogOpen(false);
  };

  const handleEdit = (doc: CodebaseDocument) => {
    setEditingDoc(doc);
    setFormData({
      title: doc.title,
      content: doc.content,
      document_type: doc.document_type,
      tags: doc.tags.join(", "),
    });
    setIsDialogOpen(true);
  };

  const handleDelete = (id: number) => {
    if (onDeleteDocument && confirm("Are you sure you want to delete this document?")) {
      onDeleteDocument(id);
    }
  };

  return (
    <div className="space-y-4">
      {/* Header with Add Button */}
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-lg font-semibold">Custom Knowledge</h3>
          <p className="text-sm text-muted-foreground">
            Add your own documentation and notes
          </p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Add Document
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>
                {editingDoc ? "Edit Document" : "Add New Document"}
              </DialogTitle>
              <DialogDescription>
                Create custom documentation for your knowledge base
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="title">Title</Label>
                <Input
                  id="title"
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                  placeholder="Enter document title"
                />
              </div>
              <div>
                <Label htmlFor="type">Document Type</Label>
                <Select
                  value={formData.document_type}
                  onValueChange={(value: DocumentType) =>
                    setFormData({ ...formData, document_type: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="note">Note</SelectItem>
                    <SelectItem value="guide">Guide</SelectItem>
                    <SelectItem value="specification">Specification</SelectItem>
                    <SelectItem value="architecture">Architecture Document</SelectItem>
                    <SelectItem value="api_doc">API Documentation</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="content">Content (Markdown supported)</Label>
                <Textarea
                  id="content"
                  value={formData.content}
                  onChange={(e) =>
                    setFormData({ ...formData, content: e.target.value })
                  }
                  placeholder="Write your documentation here..."
                  rows={10}
                  className="font-mono text-sm"
                />
              </div>
              <div>
                <Label htmlFor="tags">Tags (comma-separated)</Label>
                <Input
                  id="tags"
                  value={formData.tags}
                  onChange={(e) =>
                    setFormData({ ...formData, tags: e.target.value })
                  }
                  placeholder="react, authentication, api"
                />
              </div>
            </div>
            <DialogFooter>
              <Button
                variant="outline"
                onClick={() => {
                  setIsDialogOpen(false);
                  setEditingDoc(null);
                  setFormData({ title: "", content: "", document_type: "note", tags: "" });
                }}
              >
                Cancel
              </Button>
              <Button
                onClick={handleSubmit}
                disabled={!formData.title || !formData.content || isCreating}
              >
                {isCreating ? "Saving..." : editingDoc ? "Update" : "Create"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Documents List */}
      {documents.length > 0 ? (
        <div className="grid gap-4 md:grid-cols-2">
          {documents.map((doc) => (
            <Card key={doc.id} className="hover:shadow-md transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-2 flex-1">
                    <FileText className="h-5 w-5 text-muted-foreground mt-0.5" />
                    <div className="flex-1">
                      <CardTitle className="text-base">{doc.title}</CardTitle>
                      <CardDescription className="mt-1">
                        By {doc.created_by_name} •{" "}
                        {new Date(doc.created_at).toLocaleDateString()}
                      </CardDescription>
                    </div>
                  </div>
                  <Badge variant="secondary">{doc.document_type}</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {/* Content Preview */}
                  <div className="text-sm text-muted-foreground line-clamp-3">
                    {doc.content}
                  </div>

                  {/* Tags */}
                  {doc.tags && doc.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1">
                      {doc.tags.map((tag, i) => (
                        <Badge key={i} variant="outline" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  )}

                  {/* Actions */}
                  <div className="flex gap-2 pt-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleEdit(doc)}
                    >
                      <Edit className="h-3 w-3 mr-1" />
                      Edit
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleDelete(doc.id)}
                    >
                      <Trash2 className="h-3 w-3 mr-1" />
                      Delete
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
          <CardContent className="py-12">
            <div className="text-center text-muted-foreground">
              <FileText className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>No custom documents yet.</p>
              <p className="text-sm mt-1">
                Click &quot;Add Document&quot; to create your first entry.
              </p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

