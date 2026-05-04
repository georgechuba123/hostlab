import { error } from "console";

export function asyncHandler(schema: any = null, func: any) {
  return async (data: any) => {
    try {
      if (schema) {
        const { error, value } = schema.validate(data, JoiConfig);
        if (error) return { error: error.details[0].message };
      }

      return await func(data);
    } catch (err: any) {
      console.error(err);
      return {
        error: err.error || err.body?.message || "Something went wrong.",
      };
    }
  };
}
export const JoiConfig: any = {
  abortEarly: false,
  errors: { wrap: { label: false } },
};
