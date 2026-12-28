import express from 'express'
import { error } from 'node:console'
import { departments, subjects } from '../schema/app.js'
import { and, desc, eq, getTableColumns, ilike, or, sql } from 'drizzle-orm'
import { db } from '../db/index.js'

const router = express.Router()

router.get('/',async(req,res)=>{
    try{
        const {search,department,page=1,limit=10} = req.query

        const parsedPage = Number(page)
        const parsedLimit = Number(limit)
        const currentPage =
            Number.isInteger(parsedPage) && parsedPage > 0 ? parsedPage : 1
        const limitPerPage =
            Number.isInteger(parsedLimit) && parsedLimit > 0 ? parsedLimit : 10

        const offset = (currentPage - 1) * limitPerPage

        const filterConditions = []

        // if search query exists, filter by subject name OR subject code
        if(search){
            filterConditions.push(
                or(
                    ilike(subjects.name, `%${search}%`),
                    ilike(subjects.code, `%${search}%`)
                )
            )
        }

        // if department filter exists, match department name
        if(department){
            filterConditions.push(ilike(departments.name, `%${department}%`))
        }

        // Combine all filters using AND any exist
        const whereClause = filterConditions.length > 0 ? and(...filterConditions) : undefined;

        const countResult = await db
            .select({ count: sql<number> `count(*)`})
            .from(subjects)
            .leftJoin(departments, eq(subjects.departmentId, departments.id))
            .where(whereClause)

        const totalCount = Number(countResult[0]?.count ?? 0)
        
        const subjectsList = await db
            .select({
                 ...getTableColumns(subjects),
                department: {...getTableColumns(departments)}
             }).from(subjects).leftJoin(departments, eq(subjects.departmentId, departments.id))
             .where(whereClause)
             .orderBy(desc(subjects.createdAt))
             .limit(limitPerPage)
             .offset(offset)

        res.status(200).json({
            data: subjectsList,
            pagination: {
                page: currentPage,
                limit: limitPerPage,
                total: totalCount,
                totalPages: Math.ceil(totalCount / limitPerPage)
            }
        })
    }
    catch(e){
        console.error(`Get /subjects error:${e}`)
        res.status(500).json({error: 'Failed to fetch subjects'})
    }
})


export default router