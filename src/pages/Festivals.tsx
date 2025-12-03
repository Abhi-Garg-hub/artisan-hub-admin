import { useState } from "react";
import { Plus, Search, Edit, Trash2, Calendar, MapPin, Users, PartyPopper } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { toast } from "@/hooks/use-toast";

interface Festival {
  id: string;
  name: string;
  location: string;
  startDate: string;
  endDate: string;
  expectedVisitors: string;
  status: "upcoming" | "ongoing" | "completed";
  description: string;
}

const initialFestivals: Festival[] = [
  { id: "1", name: "Craft Mela 2024", location: "District Central", startDate: "Dec 15, 2024", endDate: "Dec 22, 2024", expectedVisitors: "50,000+", status: "upcoming", description: "Annual craft exhibition showcasing traditional artisans" },
  { id: "2", name: "Textile Festival", location: "District North", startDate: "Dec 1, 2024", endDate: "Dec 10, 2024", expectedVisitors: "30,000+", status: "ongoing", description: "Celebration of traditional weaving and textile arts" },
  { id: "3", name: "Pottery Fair", location: "District East", startDate: "Jan 5, 2025", endDate: "Jan 12, 2025", expectedVisitors: "25,000+", status: "upcoming", description: "Traditional pottery exhibition and workshops" },
  { id: "4", name: "Woodcraft Exhibition", location: "District West", startDate: "Nov 10, 2024", endDate: "Nov 20, 2024", expectedVisitors: "20,000+", status: "completed", description: "Showcase of intricate woodwork and carving" },
  { id: "5", name: "Cultural Heritage Week", location: "District South", startDate: "Feb 1, 2025", endDate: "Feb 8, 2025", expectedVisitors: "75,000+", status: "upcoming", description: "Week-long celebration of regional cultural heritage" },
];

const statusStyles = {
  upcoming: "bg-info/10 text-info border-info/20",
  ongoing: "bg-success/10 text-success border-success/20",
  completed: "bg-muted text-muted-foreground border-muted",
};

export default function Festivals() {
  const [festivals, setFestivals] = useState<Festival[]>(initialFestivals);
  const [searchQuery, setSearchQuery] = useState("");
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [selectedFestival, setSelectedFestival] = useState<Festival | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    location: "",
    startDate: "",
    endDate: "",
    expectedVisitors: "",
    description: "",
  });

  const filteredFestivals = festivals.filter(
    (festival) =>
      festival.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      festival.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAdd = () => {
    const newFestival: Festival = {
      id: Date.now().toString(),
      name: formData.name,
      location: formData.location,
      startDate: formData.startDate,
      endDate: formData.endDate,
      expectedVisitors: formData.expectedVisitors,
      status: "upcoming",
      description: formData.description,
    };
    setFestivals([...festivals, newFestival]);
    setFormData({ name: "", location: "", startDate: "", endDate: "", expectedVisitors: "", description: "" });
    setIsAddOpen(false);
    toast({ title: "Festival added successfully" });
  };

  const handleEdit = () => {
    if (!selectedFestival) return;
    setFestivals(
      festivals.map((f) =>
        f.id === selectedFestival.id
          ? {
              ...f,
              name: formData.name,
              location: formData.location,
              startDate: formData.startDate,
              endDate: formData.endDate,
              expectedVisitors: formData.expectedVisitors,
              description: formData.description,
            }
          : f
      )
    );
    setIsEditOpen(false);
    setSelectedFestival(null);
    toast({ title: "Festival updated successfully" });
  };

  const handleDelete = (id: string) => {
    setFestivals(festivals.filter((f) => f.id !== id));
    toast({ title: "Festival deleted successfully", variant: "destructive" });
  };

  const openEditDialog = (festival: Festival) => {
    setSelectedFestival(festival);
    setFormData({
      name: festival.name,
      location: festival.location,
      startDate: festival.startDate,
      endDate: festival.endDate,
      expectedVisitors: festival.expectedVisitors,
      description: festival.description,
    });
    setIsEditOpen(true);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between animate-fade-in">
        <div>
          <h1 className="font-display text-2xl font-bold text-foreground md:text-3xl">
            Festivals
          </h1>
          <p className="mt-1 text-muted-foreground">
            Manage cultural festivals and events.
          </p>
        </div>
        <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
          <DialogTrigger asChild>
            <Button className="gradient-accent text-accent-foreground">
              <Plus className="mr-2 h-4 w-4" />
              Add Festival
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Festival</DialogTitle>
              <DialogDescription>Create a new festival or cultural event.</DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="name">Festival Name</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Enter festival name"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="location">Location</Label>
                <Input
                  id="location"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  placeholder="Enter location"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="startDate">Start Date</Label>
                  <Input
                    id="startDate"
                    value={formData.startDate}
                    onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                    placeholder="Dec 15, 2024"
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="endDate">End Date</Label>
                  <Input
                    id="endDate"
                    value={formData.endDate}
                    onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                    placeholder="Dec 22, 2024"
                  />
                </div>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="visitors">Expected Visitors</Label>
                <Input
                  id="visitors"
                  value={formData.expectedVisitors}
                  onChange={(e) => setFormData({ ...formData, expectedVisitors: e.target.value })}
                  placeholder="50,000+"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Enter festival description"
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsAddOpen(false)}>Cancel</Button>
              <Button onClick={handleAdd}>Add Festival</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { label: "Upcoming", value: festivals.filter(f => f.status === "upcoming").length, color: "bg-info" },
          { label: "Ongoing", value: festivals.filter(f => f.status === "ongoing").length, color: "bg-success" },
          { label: "Completed", value: festivals.filter(f => f.status === "completed").length, color: "bg-muted-foreground" },
        ].map((stat, index) => (
          <div
            key={stat.label}
            className="rounded-xl bg-card p-4 shadow-soft animate-slide-up"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <div className="flex items-center gap-2">
              <div className={cn("h-2 w-2 rounded-full", stat.color)} />
              <span className="text-sm text-muted-foreground">{stat.label}</span>
            </div>
            <p className="mt-2 font-display text-2xl font-bold text-card-foreground">
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      {/* Search */}
      <div className="relative max-w-md animate-slide-up" style={{ animationDelay: "150ms" }}>
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search festivals..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Festivals Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filteredFestivals.map((festival, index) => (
          <div
            key={festival.id}
            className="group rounded-xl bg-card p-5 shadow-soft transition-all hover:shadow-medium animate-slide-up"
            style={{ animationDelay: `${(index + 3) * 50}ms` }}
          >
            <div className="flex items-start justify-between">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10">
                <PartyPopper className="h-6 w-6 text-accent" />
              </div>
              <Badge variant="outline" className={statusStyles[festival.status]}>
                {festival.status}
              </Badge>
            </div>

            <h3 className="mt-4 font-display text-lg font-semibold text-card-foreground">
              {festival.name}
            </h3>
            <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
              {festival.description}
            </p>

            <div className="mt-4 space-y-2 text-sm">
              <div className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="h-4 w-4" />
                {festival.location}
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Calendar className="h-4 w-4" />
                {festival.startDate} - {festival.endDate}
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Users className="h-4 w-4" />
                {festival.expectedVisitors} expected
              </div>
            </div>

            <div className="mt-4 flex gap-2 pt-4 border-t border-border">
              <Button variant="outline" size="sm" className="flex-1" onClick={() => openEditDialog(festival)}>
                <Edit className="mr-2 h-4 w-4" />
                Edit
              </Button>
              <Button variant="destructive" size="sm" onClick={() => handleDelete(festival.id)}>
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        ))}
      </div>

      {/* Edit Dialog */}
      <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Festival</DialogTitle>
            <DialogDescription>Update festival information.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="edit-name">Festival Name</Label>
              <Input
                id="edit-name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="edit-location">Location</Label>
              <Input
                id="edit-location"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="edit-startDate">Start Date</Label>
                <Input
                  id="edit-startDate"
                  value={formData.startDate}
                  onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="edit-endDate">End Date</Label>
                <Input
                  id="edit-endDate"
                  value={formData.endDate}
                  onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                />
              </div>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="edit-visitors">Expected Visitors</Label>
              <Input
                id="edit-visitors"
                value={formData.expectedVisitors}
                onChange={(e) => setFormData({ ...formData, expectedVisitors: e.target.value })}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="edit-description">Description</Label>
              <Textarea
                id="edit-description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditOpen(false)}>Cancel</Button>
            <Button onClick={handleEdit}>Save Changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
