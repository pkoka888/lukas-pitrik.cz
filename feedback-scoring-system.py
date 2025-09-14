#!/usr/bin/env python3
"""
🏆 GEM FEEDBACK & SCORING SYSTEM
Collects and analyzes feedback from projects using shared gems
"""

import json
import sys
from pathlib import Path
from datetime import datetime
from typing import Dict, List, Any
import statistics

class GemFeedbackSystem:
    def __init__(self):
        self.scores_file = Path("mcp-servers/gitmcp/gem_scores.json")
        self.usage_log = Path("mcp-servers/gitmcp/gem_usage.log")

        # Create directories if they don't exist
        self.scores_file.parent.mkdir(parents=True, exist_ok=True)

    def record_feedback(self, gem_name: str, version: str, feedback: Dict[str, Any]) -> Dict[str, Any]:
        """Record user feedback for a gem"""

        # Load existing scores
        scores = self._load_scores()

        gem_key = f"{gem_name}:{version}"
        if gem_key not in scores:
            scores[gem_key] = {
                "gem_name": gem_name,
                "version": version,
                "usage_count": 0,
                "total_score": 0,
                "feedback_entries": [],
                "created_at": datetime.now().isoformat()
            }

        # Create feedback entry
        feedback_entry = {
            "timestamp": datetime.now().isoformat(),
            "user_project": feedback.get("user_project", "unknown"),
            "score": feedback.get("score", 5),
            "success": feedback.get("success", True),
            "issues": feedback.get("issues", []),
            "recommendations": feedback.get("recommendations", []),
            "context": feedback.get("context", ""),
            "usage_type": feedback.get("usage_type", "integration"),
            "performance_impact": feedback.get("performance_impact", "neutral")
        }

        # Update scores
        scores[gem_key]["usage_count"] += 1
        scores[gem_key]["total_score"] += feedback_entry["score"]
        scores[gem_key]["feedback_entries"].append(feedback_entry)
        scores[gem_key]["average_score"] = scores[gem_key]["total_score"] / scores[gem_key]["usage_count"]
        scores[gem_key]["last_used"] = datetime.now().isoformat()

        # Save updated scores
        self._save_scores(scores)

        # Log the usage
        self._log_usage(gem_key, feedback_entry)

        return {
            "success": True,
            "gem": gem_key,
            "new_average_score": scores[gem_key]["average_score"],
            "usage_count": scores[gem_key]["usage_count"],
            "feedback_recorded": True
        }

    def get_gem_quality_report(self, gem_name: str = None) -> Dict[str, Any]:
        """Generate quality report for gems"""
        scores = self._load_scores()

        if gem_name:
            # Report for specific gem
            gem_scores = {k: v for k, v in scores.items() if k.startswith(f"{gem_name}:")}
        else:
            # Report for all gems
            gem_scores = scores

        if not gem_scores:
            return {"error": f"No data found for gem: {gem_name}" if gem_name else "No gem data available"}

        report = {
            "generated_at": datetime.now().isoformat(),
            "total_gems": len(gem_scores),
            "gems": []
        }

        for gem_key, data in gem_scores.items():
            gem_report = {
                "gem": gem_key,
                "average_score": data.get("average_score", 0),
                "usage_count": data["usage_count"],
                "quality_tier": self._determine_quality_tier(data),
                "success_rate": self._calculate_success_rate(data),
                "common_issues": self._extract_common_issues(data),
                "top_recommendations": self._extract_recommendations(data),
                "user_projects": list(set([f["user_project"] for f in data["feedback_entries"]]))
            }
            report["gems"].append(gem_report)

        # Sort by quality
        report["gems"].sort(key=lambda x: x["average_score"], reverse=True)

        return report

    def get_recommendations_for_project(self, project_type: str, min_score: float = 7.0) -> List[Dict[str, Any]]:
        """Get gem recommendations for a project type"""
        scores = self._load_scores()
        recommendations = []

        for gem_key, data in scores.items():
            if (data["usage_count"] >= 2 and
                data.get("average_score", 0) >= min_score):

                # Calculate compatibility score
                compatibility = self._calculate_compatibility(data, project_type)

                if compatibility > 0.3:  # Minimum compatibility threshold
                    recommendations.append({
                        "gem": gem_key,
                        "gem_name": data["gem_name"],
                        "version": data["version"],
                        "score": data.get("average_score", 0),
                        "usage_count": data["usage_count"],
                        "compatibility": compatibility,
                        "success_rate": self._calculate_success_rate(data),
                        "recommendation_reason": self._generate_recommendation_reason(data, project_type)
                    })

        # Sort by score and compatibility
        recommendations.sort(key=lambda x: (x["score"] * x["compatibility"]), reverse=True)

        return recommendations[:10]  # Top 10 recommendations

    def _load_scores(self) -> Dict[str, Any]:
        """Load scores from file"""
        if not self.scores_file.exists():
            return {}

        try:
            return json.loads(self.scores_file.read_text())
        except (json.JSONDecodeError, FileNotFoundError):
            return {}

    def _save_scores(self, scores: Dict[str, Any]):
        """Save scores to file"""
        self.scores_file.write_text(json.dumps(scores, indent=2, sort_keys=True))

    def _log_usage(self, gem_key: str, feedback_entry: Dict[str, Any]):
        """Log gem usage"""
        log_line = (
            f"{feedback_entry['timestamp']} | "
            f"{gem_key} | "
            f"Project: {feedback_entry['user_project']} | "
            f"Score: {feedback_entry['score']} | "
            f"Success: {feedback_entry['success']} | "
            f"Type: {feedback_entry['usage_type']}\n"
        )

        with open(self.usage_log, "a", encoding='utf-8') as f:
            f.write(log_line)

    def _determine_quality_tier(self, gem_data: Dict[str, Any]) -> str:
        """Determine quality tier based on score and usage"""
        score = gem_data.get("average_score", 0)
        usage = gem_data["usage_count"]
        success_rate = self._calculate_success_rate(gem_data)

        if score >= 8.5 and usage >= 5 and success_rate >= 0.9:
            return "🏆 GOLD - Production Ready"
        elif score >= 7.0 and usage >= 3 and success_rate >= 0.8:
            return "🥈 SILVER - Reliable"
        elif score >= 5.5 and usage >= 2 and success_rate >= 0.7:
            return "🥉 BRONZE - Usable"
        else:
            return "⚠️ EXPERIMENTAL - Use with caution"

    def _calculate_success_rate(self, gem_data: Dict[str, Any]) -> float:
        """Calculate success rate from feedback"""
        if not gem_data["feedback_entries"]:
            return 0.0

        successful = sum(1 for f in gem_data["feedback_entries"] if f["success"])
        return successful / len(gem_data["feedback_entries"])

    def _extract_common_issues(self, gem_data: Dict[str, Any]) -> List[str]:
        """Extract most common issues"""
        all_issues = []
        for feedback in gem_data["feedback_entries"]:
            all_issues.extend(feedback.get("issues", []))

        # Count issue frequency
        issue_count = {}
        for issue in all_issues:
            issue_count[issue] = issue_count.get(issue, 0) + 1

        # Return top 3 most common issues
        sorted_issues = sorted(issue_count.items(), key=lambda x: x[1], reverse=True)
        return [issue for issue, count in sorted_issues[:3]]

    def _extract_recommendations(self, gem_data: Dict[str, Any]) -> List[str]:
        """Extract top recommendations"""
        all_recommendations = []
        for feedback in gem_data["feedback_entries"]:
            all_recommendations.extend(feedback.get("recommendations", []))

        # Count recommendation frequency
        rec_count = {}
        for rec in all_recommendations:
            rec_count[rec] = rec_count.get(rec, 0) + 1

        # Return top 3 most common recommendations
        sorted_recs = sorted(rec_count.items(), key=lambda x: x[1], reverse=True)
        return [rec for rec, count in sorted_recs[:3]]

    def _calculate_compatibility(self, gem_data: Dict[str, Any], project_type: str) -> float:
        """Calculate compatibility score for project type"""
        compatible_types = {
            "web": ["ui", "frontend", "react", "vue", "web"],
            "api": ["backend", "api", "server", "database"],
            "ui": ["frontend", "ui", "react", "vue", "web", "design"],
            "backend": ["api", "server", "backend", "database"],
            "testing": ["test", "qa", "validation", "testing"],
            "business": ["workflow", "management", "business", "enterprise"]
        }

        # Simple keyword matching for now
        gem_context = " ".join([
            gem_data.get("gem_name", ""),
            " ".join([f.get("context", "") for f in gem_data.get("feedback_entries", [])])
        ]).lower()

        if project_type.lower() in compatible_types:
            keywords = compatible_types[project_type.lower()]
            matches = sum(1 for keyword in keywords if keyword in gem_context)
            return min(1.0, matches / len(keywords))

        return 0.5  # Default moderate compatibility

    def _generate_recommendation_reason(self, gem_data: Dict[str, Any], project_type: str) -> str:
        """Generate human-readable recommendation reason"""
        score = gem_data.get("average_score", 0)
        usage = gem_data["usage_count"]
        success_rate = self._calculate_success_rate(gem_data)

        reasons = []

        if score >= 8.0:
            reasons.append(f"Excellent score ({score:.1f}/10)")
        elif score >= 7.0:
            reasons.append(f"Good score ({score:.1f}/10)")

        if usage >= 5:
            reasons.append(f"Well-tested ({usage} uses)")
        elif usage >= 3:
            reasons.append(f"Proven ({usage} uses)")

        if success_rate >= 0.9:
            reasons.append("Very reliable")
        elif success_rate >= 0.8:
            reasons.append("Reliable")

        return ", ".join(reasons) if reasons else "New gem with potential"

def main():
    """CLI interface for feedback system"""
    if len(sys.argv) < 2:
        print("Usage: python feedback-scoring-system.py [record|report|recommend]")
        sys.exit(1)

    system = GemFeedbackSystem()
    command = sys.argv[1]

    if command == "record":
        # Interactive feedback recording
        print("🏆 Gem Feedback Recording")
        gem_name = input("Gem name: ")
        version = input("Version: ")
        user_project = input("Your project name: ")
        score = int(input("Score (1-10): "))
        success = input("Success? (y/n): ").lower() == 'y'
        context = input("How did you use it? ")

        issues = []
        while True:
            issue = input("Issue (empty to skip): ")
            if not issue:
                break
            issues.append(issue)

        recommendations = []
        while True:
            rec = input("Recommendation (empty to skip): ")
            if not rec:
                break
            recommendations.append(rec)

        feedback = {
            "user_project": user_project,
            "score": score,
            "success": success,
            "context": context,
            "issues": issues,
            "recommendations": recommendations
        }

        result = system.record_feedback(gem_name, version, feedback)
        print(f"\n✅ Feedback recorded! New average: {result['new_average_score']:.1f}/10")

    elif command == "report":
        gem_name = sys.argv[2] if len(sys.argv) > 2 else None
        report = system.get_gem_quality_report(gem_name)

        if "error" in report:
            print(f"❌ {report['error']}")
        else:
            print(f"\n📊 GEM QUALITY REPORT")
            print(f"Generated: {report['generated_at']}")
            print(f"Total gems: {report['total_gems']}")

            for gem in report["gems"]:
                print(f"\n💎 {gem['gem']}")
                print(f"   Quality: {gem['quality_tier']}")
                print(f"   Score: {gem['average_score']:.1f}/10")
                print(f"   Success Rate: {gem['success_rate']:.1%}")
                print(f"   Used by: {', '.join(gem['user_projects'])}")

                if gem['common_issues']:
                    print(f"   Common issues: {', '.join(gem['common_issues'])}")

                if gem['top_recommendations']:
                    print(f"   Recommendations: {', '.join(gem['top_recommendations'])}")

    elif command == "recommend":
        project_type = sys.argv[2] if len(sys.argv) > 2 else "web"
        recommendations = system.get_recommendations_for_project(project_type)

        print(f"\n🎯 RECOMMENDATIONS FOR {project_type.upper()} PROJECT")

        if not recommendations:
            print("No recommendations available yet. Be the first to create and rate gems!")
        else:
            for i, rec in enumerate(recommendations, 1):
                print(f"\n{i}. 💎 {rec['gem_name']} v{rec['version']}")
                print(f"   Score: {rec['score']:.1f}/10 | Success Rate: {rec['success_rate']:.1%}")
                print(f"   Compatibility: {rec['compatibility']:.1%}")
                print(f"   Reason: {rec['recommendation_reason']}")

if __name__ == "__main__":
    main()