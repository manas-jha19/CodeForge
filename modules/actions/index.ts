"use server";
import React from "react";
import { getCurrentUserData } from "../auth/actions";
import { prisma } from "@/lib/db";
import { success } from "zod";

export const getAllProblems = async () => {
  try {
    const user = await getCurrentUserData();
    const problems = await prisma.problem.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });
    return {
      success: true,
      data: problems,
    };
  } catch (error) {
    console.error("Error fetching problems", error);
    return { success: false, error: "Failed to fetch problems" };
  }
};

export const getProblemById = async (id: string) => {
  try {
    const problem = await prisma.problem.findUnique({
      where: { id: id },
    });

    return {
      success: true,
      data: problem,
    };
  } catch (error) {
    console.log("Problem fetching error", error);
    return {
      success: false,
      error: "Failed to fetch problem",
    };
  }
};
